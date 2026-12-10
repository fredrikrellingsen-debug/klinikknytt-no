import 'server-only';
import { prisma } from '@/lib/prisma';
import { finnIdFraSlug, lagSlugKart } from '@/lib/slug';

/**
 * Slug-kartet for alle publiserte artikler på dette domenet.
 *
 * Kartet må bygges fra hele settet, ikke fra én artikkel: en slug er bare unik
 * fordi `lagSlugKart` ser alle titlene samtidig. Det er derfor et par hundre
 * byte per artikkel (id + tittel), ikke artikkelteksten, og det bufres i 60
 * sekunder — samme takt som `revalidate` på sidene. Bufret ligger på
 * `globalThis` slik at det overlever en varm omlasting i utviklingsmodus.
 *
 * Databasen er delt av alle magasinene i DigitalPR-huben, så spørringen er
 * alltid avgrenset til domenene som hører til dette magasinet.
 */

const LEVETID_MS = 60_000;

interface Kartholder {
  hentet: number;
  kart: Map<string, string>;
}

const globalt = globalThis as unknown as {
  __artikkelSlugKart?: Map<string, Kartholder>;
};

function lager(): Map<string, Kartholder> {
  if (!globalt.__artikkelSlugKart) globalt.__artikkelSlugKart = new Map();
  return globalt.__artikkelSlugKart;
}

export async function hentSlugKart(domener: string[]): Promise<Map<string, string>> {
  const nokkel = [...domener].sort().join(',');
  const bufret = lager().get(nokkel);
  const naa = Date.now();

  if (bufret && naa - bufret.hentet < LEVETID_MS) {
    return bufret.kart;
  }

  try {
    const rader = await prisma.article.findMany({
      where: {
        status: 'published',
        publisher: { domain: { in: domener } },
      },
      select: { id: true, title: true },
      orderBy: { publishedAt: 'desc' },
    });
    const kart = lagSlugKart(rader);
    lager().set(nokkel, { hentet: naa, kart });
    return kart;
  } catch (feil) {
    // Feiler databasen skal ikke slugen bli en gjettet verdi: vi returnerer et
    // tomt kart, og siden svarer 404 i stedet for å peke på feil artikkel.
    console.error(
      'artikkelSlug: kunne ikke hente slug-kart —',
      String((feil as Error)?.message ?? feil).split('\n')[0].slice(0, 300)
    );
    return bufret?.kart ?? new Map();
  }
}

export function slugFor(kart: Map<string, string>, artikkelId: string): string {
  return kart.get(artikkelId) ?? artikkelId;
}

export async function finnArtikkelIdFraSlug(
  domener: string[],
  slug: string
): Promise<string | null> {
  const kart = await hentSlugKart(domener);
  return finnIdFraSlug(kart, slug);
}

/** Den kanoniske, absolutte URL-en for en artikkel. */
export function artikkelUrl(domene: string, kart: Map<string, string>, artikkelId: string): string {
  return `https://${domene}/artikkel/${slugFor(kart, artikkelId)}`;
}
