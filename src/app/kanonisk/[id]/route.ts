import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { SITE_CONFIG } from '@/config/site';
import { getDomainCandidates } from '@/lib/domain';
import { hentSlugKart, slugFor } from '@/lib/artikkelSlug';

/**
 * Svarer 301 fra en gammel CUID-adresse til artikkelens lesbare slug.
 *
 * Kalles aldri direkte av en leser: `src/proxy.ts` skriver om
 * `/artikkel/<cuid>` hit, slik at svaret blir en ekte 301 og ikke Next sin 308.
 * Finnes ikke artikkelen (eller er den upublisert), svarer ruten 404 — vi skal
 * ikke sende en permanent omdirigering til noe som ikke finnes.
 */
export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const domener = getDomainCandidates(SITE_CONFIG.domain);

  const artikkel = await prisma.article
    .findFirst({
      where: {
        id,
        status: 'published',
        publisher: { domain: { in: domener } },
      },
      select: { id: true },
    })
    .catch(() => null);

  if (!artikkel) {
    return new NextResponse('Saken finnes ikke.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const kart = await hentSlugKart(domener);
  const slug = slugFor(kart, artikkel.id);

  // Uten en slug ville vi omdirigert til oss selv i en løkke.
  if (!slug || slug === artikkel.id) {
    return new NextResponse('Saken finnes ikke.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  /*
   * Målet bygges fra det offentlige domenet, ikke fra `request.nextUrl`: bak
   * Railways proxy er den interne verten `0.0.0.0:8080`, og en omdirigering dit
   * ville sendt leseren til en adresse som ikke finnes. Målt 10.12.2026 svarte
   * første forsøk `location: https://0.0.0.0:8080/artikkel/...`.
   *
   * Spørrestrengen beholdes, så kampanjeparametere (utm_*) følger med videre.
   */
  const mal = new URL(`https://${SITE_CONFIG.displayDomain}/artikkel/${slug}`);
  mal.search = request.nextUrl.search;

  return NextResponse.redirect(mal, 301);
}
