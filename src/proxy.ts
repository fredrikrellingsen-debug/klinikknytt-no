import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Gammel artikkeladresse → lesbar slug, med ekte 301.
 *
 * Artiklene lå på `/artikkel/<cuid>`, og de adressene er indeksert i Google og
 * delt i lenker. De skal ikke dø, men peke permanent videre. Next sin egen
 * `permanentRedirect` svarer 308, og bestillingen fra Fredrik 10.12.2026 ba om
 * 301; derfor gjøres oppslaget i en rutehandler (`/kanonisk/[id]`) som kan
 * svare med nøyaktig 301, og denne proxy-en bare sender CUID-adressen dit.
 *
 * Proxy-en gjør ingen databaseoppslag — den kjenner bare formen på en CUID
 * (`c` + 20–24 tegn) og rører ingen andre stier. En slug inneholder
 * bindestreker og kan derfor ikke forveksles med en CUID; `slugify` sørger i
 * tillegg for at en slug aldri havner på CUID-formen.
 */
const CUID_STI = /^\/artikkel\/(c[a-z0-9]{20,24})$/;

export function proxy(request: NextRequest) {
  const treff = CUID_STI.exec(request.nextUrl.pathname);
  if (!treff) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/kanonisk/${treff[1]}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/artikkel/:sti*'],
};
