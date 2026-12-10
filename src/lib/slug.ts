/**
 * Lesbare norske URL-slugs for artikler.
 *
 * Hvorfor (10.12.2026): artikkel-URL-ene var tekniske CUID-er, som
 * `/artikkel/cmxh14tup00z9oz0x9odguh14`. De sier ingenting til en leser som ser
 * dem i et søkeresultat eller deler dem, og de inneholder ingen søkeord. Her
 * lages en slug fra tittelen i stedet, og den gamle CUID-adressen omdirigeres
 * permanent (se `src/middleware.ts` og `src/app/kanonisk/[id]/route.ts`).
 *
 * Reglene er med vilje enkle og deterministiske:
 *
 * - æ → ae, ø → o, å → a, og andre aksenter fjernes (é → e).
 * - Alt annet enn a-z og 0-9 blir bindestrek, og bindestreker kollapses.
 * - Maks 80 tegn, kuttet ved ordgrense — ikke midt i et ord.
 * - To artikler som gir samme slug får `-2`, `-3` osv., tildelt i id-rekkefølge
 *   (CUID-er sorterer etter opprettelse). Da beholder den eldste artikkelen
 *   slug-en sin når en ny publiseres, og ingen eksisterende lenke endrer mål.
 *
 * Funksjonene her er rene og uten database, så de kan testes for seg.
 */

const MAKS_LENGDE = 80;

/**
 * Småord som ikke skal stå sist i en avkuttet slug. Uten dette blir en slug på
 * 80 tegn lett stående med «-i», «-av» eller «-for» på slutten, som ser ut som
 * en avkuttet setning. Fjerningen gjøres bare når slugen faktisk er kuttet.
 */
const SMAAORD = new Set([
  'i',
  'av',
  'pa',
  'til',
  'og',
  'for',
  'med',
  'som',
  'er',
  'en',
  'et',
  'den',
  'det',
  'de',
  'fra',
  'ved',
  'om',
  'har',
  'kan',
  'ma',
  'skal',
  'blir',
  'seg',
  'mot',
  'under',
  'over',
  'etter',
  'hos',
  'mellom',
  'eller',
]);

/** Bokstaver som ikke dekomponeres til a-z av NFD, eller som skal leses norsk. */
const TEGN: Record<string, string> = {
  æ: 'ae',
  ø: 'o',
  å: 'a',
  ä: 'ae',
  ö: 'o',
  ü: 'u',
  ß: 'ss',
  đ: 'd',
  ð: 'd',
  þ: 'th',
};

export function slugify(tittel: string, maksLengde: number = MAKS_LENGDE): string {
  const rå = (tittel || '').toLowerCase().trim();

  const byttet = rå.replace(/[æøåäöüßđðþ]/g, (tegn) => TEGN[tegn] ?? tegn);
  const utenAksent = byttet.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  let slug = utenAksent
    .replace(/&/g, ' og ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');

  if (slug.length > maksLengde) {
    const kuttet = slug.slice(0, maksLengde);
    const sisteBindestrek = kuttet.lastIndexOf('-');
    // Kutter ved ordgrense når det gir mening (ikke et halvt ord), ellers hardt.
    slug = (sisteBindestrek > maksLengde * 0.55 ? kuttet.slice(0, sisteBindestrek) : kuttet)
      .replace(/-+$/g, '');

    // Fjern småord som havnet sist, så slugen ikke slutter med «-i» eller «-av».
    let deler = slug.split('-');
    while (deler.length > 2 && SMAAORD.has(deler[deler.length - 1])) {
      deler = deler.slice(0, -1);
    }
    slug = deler.join('-');
  }

  if (!slug) slug = 'sak';

  // En slug skal aldri kunne forveksles med en CUID, ellers ville
  // middleware-omdirigeringen av `/artikkel/<cuid>` tatt den.
  if (erCuid(slug)) slug = `${slug}-sak`;

  return slug;
}

/** CUID-ene i denne basen er `c` + 24 tegn (målt i produksjonsdata 10.12.2026). */
export function erCuid(verdi: string): boolean {
  return /^c[a-z0-9]{20,24}$/.test(verdi || '');
}

export interface SlugKilde {
  id: string;
  title: string;
}

/**
 * Gir hver artikkel en unik slug. Rekkefølgen er id stigende, som er
 * opprettelsesrekkefølgen for CUID-er: den eldste artikkelen får grunnslug-en,
 * og en senere artikkel med samme tittel får `-2`.
 */
export function lagSlugKart(artikler: SlugKilde[]): Map<string, string> {
  const kart = new Map<string, string>();
  const brukt = new Map<string, number>();

  const sortert = [...artikler].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  for (const artikkel of sortert) {
    const grunn = slugify(artikkel.title);
    const antall = brukt.get(grunn) ?? 0;
    brukt.set(grunn, antall + 1);
    kart.set(artikkel.id, antall === 0 ? grunn : `${grunn}-${antall + 1}`);
  }

  return kart;
}

/** Finn artikkel-id ut fra slug. Returnerer null når ingen artikkel har slugen. */
export function finnIdFraSlug(kart: Map<string, string>, slug: string): string | null {
  for (const [id, artikkelSlug] of kart) {
    if (artikkelSlug === slug) return id;
  }
  return null;
}
