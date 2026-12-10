export interface ArticleLike {
  title: string;
  content: string;
  customer?: {
    tags?: string[] | null;
  } | null;
}

const DATA_CATEGORY_BLOCK_REGEX =
  /<div\b[^>]*\bdata-category\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>[\s\S]*?<\/div>/i;
const DATA_CATEGORY_ATTR_REGEX =
  /<[a-z]+\b[^>]*\bdata-category\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/i;
const STRIP_DATA_CATEGORY_BLOCKS =
  /<div\b[^>]*\bdata-category\s*=[^>]*>[\s\S]*?<\/div>/gi;

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&laquo;/gi, '«')
    .replace(/&raquo;/gi, '»')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

function stripHtmlToPlainText(html: string): string {
  if (!html) return '';
  const withoutMetaDivs = html.replace(STRIP_DATA_CATEGORY_BLOCKS, ' ');
  const withoutTags = withoutMetaDivs.replace(/<[^>]*>?/gm, ' ');
  return decodeBasicEntities(withoutTags).replace(/\s+/g, ' ').trim();
}

/**
 * Henter redaksjonell kategori for en artikkel:
 * 1) Leser <div data-category="..."> i innholdet dersom den finnes.
 * 2) Matcher mot nettstedets kategorier via tags, tittel og brødtekst.
 * 3) Faller tilbake til første kategori i SITE_CONFIG eller 'Aktuelt'.
 */
export function extractCategory(
  article: ArticleLike,
  siteCategories: string[]
): string {
  const safeCategories = Array.isArray(siteCategories)
    ? siteCategories.map((c) => c.trim()).filter(Boolean)
    : [];
  const fallback = safeCategories[0] || 'Aktuelt';

  const content = article?.content || '';
  const title = article?.title || '';
  const tags = article?.customer?.tags || [];

  // 1. Direkte data-category-attributt i artikkelinnholdet
  const blockMatch = content.match(DATA_CATEGORY_BLOCK_REGEX);
  const attrMatch = blockMatch || content.match(DATA_CATEGORY_ATTR_REGEX);
  const rawDataCategory = (attrMatch?.[1] || attrMatch?.[2] || attrMatch?.[3] || '').trim();

  if (rawDataCategory) {
    const decoded = decodeBasicEntities(rawDataCategory).trim();
    const canonical = safeCategories.find(
      (cat) => cat.toLowerCase() === decoded.toLowerCase()
    );
    if (canonical) return canonical;
    if (decoded.length > 0 && decoded.length <= 48) {
      return decoded;
    }
  }

  // 2. Match mot kundetags (kun dersom kundetags peker på én spesifikk kategori,
  // ikke redaksjonskontoer som har alle magasinets kategorier som tags)
  if (tags.length > 0 && safeCategories.length > 0) {
    const normalizedTags = tags.map((t) => t.toLowerCase().trim());
    const matchedCategories = safeCategories.filter((cat) => {
      const catLower = cat.toLowerCase();
      return normalizedTags.some((tag) => tag === catLower || tag.includes(catLower));
    });
    if (matchedCategories.length === 1) {
      return matchedCategories[0];
    }
  }

  // 3. Match mot tittel
  const lowerTitle = title.toLowerCase();
  for (const cat of safeCategories) {
    if (lowerTitle.includes(cat.toLowerCase())) {
      return cat;
    }
  }

  // 4. Match mot renset artikkeltekst
  const lowerBody = stripHtmlToPlainText(content).toLowerCase();
  for (const cat of safeCategories) {
    if (lowerBody.includes(cat.toLowerCase())) {
      return cat;
    }
  }

  return fallback;
}

/**
 * Estimerer lesetid i minutter basert på 210 ord/min, avgrenset mellom 3 og 12 minutter.
 */
export function estimateReadMinutes(html: string): number {
  const plain = stripHtmlToPlainText(html);
  if (!plain) return 3;
  const words = plain.split(/\s+/).filter(Boolean).length;
  const minutes = Math.round(words / 210);
  return Math.max(3, Math.min(12, minutes));
}

/**
 * Henter et rent tekstutdrag uten HTML-tagger og skjulte data-category-markører.
 */
export function extractExcerpt(html: string, maxLength: number = 180): string {
  const clean = stripHtmlToPlainText(html);
  if (!clean) return '';
  if (clean.length <= maxLength) return clean;

  const sliced = clean.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > maxLength * 0.65 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.trim().replace(/[.,;:!?-]+$/, '')}…`;
}

/**
 * Tittel for <title> i Google-søket.
 *
 * Målt 10.12.2026 var titlene 96–110 tegn med magasinnavnet hengt på, altså
 * godt over det Google viser (ca. 60 tegn / 580 px). Google kuttet dem selv,
 * ofte midt i et ord. Her kuttes tittelen ved ordgrense før den blir for lang,
 * og magasinnavnet henges ikke på: Google viser nettstedets navn i tillegg, så
 * suffikset spiste bare plass fra selve saken.
 */
export function lagSidetittel(tittel: string, maksLength: number = 62): string {
  const ren = (tittel || '').trim().replace(/\s+/g, ' ');
  if (ren.length <= maksLength) return ren;

  /*
   * Titlene her har formen «kort sagt: utdypning». Når helheten ikke får plass,
   * er den korte delen foran kolon en hel setning og et bedre søkeresultat enn
   * en utdypning som er kuttet midt i.
   *
   * Kravet om minst fem ord foran kolon er ikke pynt: flere saker deler en kort
   * inngang som «Styrearbeid i praksis», og kuttet der ville gitt to sider samme
   * <title>. Med fem ord eller mer beholder hver sak sin egen tittel.
   */
  const kolon = ren.indexOf(':');
  if (kolon >= 30 && kolon <= maksLength) {
    const foranKolon = ren.slice(0, kolon).trim();
    if (foranKolon.split(/\s+/).length >= 5) return foranKolon;
  }

  const sliced = ren.slice(0, maksLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > maksLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;

  // En tittel som slutter med «… strøm og» ser avkuttet ut i søket. Fjern
  // småord på slutten, men aldri så mye at tittelen blir meningsløs.
  const smaaord = new Set(['i', 'av', 'pa', 'til', 'og', 'for', 'med', 'som', 'er', 'om', 'ved', 'fra']);
  let deler = trimmed.split(/\s+/);
  while (deler.length > 4 && smaaord.has(deler[deler.length - 1].toLowerCase())) {
    deler = deler.slice(0, -1);
  }
  const utenHale = deler.join(' ').replace(/[\s,;:–—-]+$/, '');

  // Blir den for kort, er hele tittelen bedre enn en halv setning.
  return utenHale.length >= 30 ? utenHale : ren;
}

/**
 * Meta-beskrivelse for Google.
 *
 * Utdraget `extractExcerpt` avslutter med «…», som er riktig i et kort på
 * forsiden men feil i et søkeresultat. Her kuttes det ved siste hele setning
 * når det finnes en, ellers ved ordgrense, og teksten avsluttes med punktum.
 */
export function lagMetaBeskrivelse(html: string, maksLength: number = 155): string {
  const ren = stripHtmlToPlainText(html);
  if (!ren) return '';
  if (ren.length <= maksLength) return /[.!?]$/.test(ren) ? ren : `${ren}.`;

  const kutt = ren.slice(0, maksLength);

  // Helst slutten på en setning: da leser beskrivelsen som en helhet.
  const setningsSlutt = Math.max(
    kutt.lastIndexOf('. '),
    kutt.lastIndexOf('! '),
    kutt.lastIndexOf('? ')
  );
  if (setningsSlutt > maksLength * 0.55) {
    return kutt.slice(0, setningsSlutt + 1).trim();
  }

  const lastSpace = kutt.lastIndexOf(' ');
  const trimmed = lastSpace > maksLength * 0.6 ? kutt.slice(0, lastSpace) : kutt;
  const utenHale = trimmed.trim().replace(/[\s,;:–—-]+$/, '');
  return utenHale ? `${utenHale}.` : '';
}

export interface InternLenke {
  tittel: string;
  sti: string;
}

function escapeHtml(verdi: string): string {
  return verdi
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Setter en «Les også»-boks inn i selve artikkelteksten, etter andre avsnitt.
 *
 * «Les også» nederst på siden finnes fra før, men den hjelper bare den som
 * leser helt til bunnen. En boks inne i teksten fanger den som er i ferd med å
 * forlate saken, og gir en intern lenke fra en indeksert side til en annen.
 *
 * Funksjonen kjøres etter `sanitizeHtml`, så det som settes inn her er vår
 * egen markup med escapet tittel og sti — ikke innhold fra databasen.
 */
export function injiserLesOgsa(html: string, lenker: InternLenke[]): string {
  if (!html || lenker.length === 0) return html;

  const punkter = lenker
    .map((lenke) => `<li><a href="${escapeHtml(lenke.sti)}">${escapeHtml(lenke.tittel)}</a></li>`)
    .join('');
  const boks = `<aside class="les-ogsa-boks" aria-label="Les også"><p class="les-ogsa-tittel">Les også</p><ul>${punkter}</ul></aside>`;

  const andreAvsnitt = (() => {
    const regex = /<\/p>/gi;
    let treff: RegExpExecArray | null = null;
    let antall = 0;
    while ((treff = regex.exec(html)) !== null) {
      antall += 1;
      if (antall === 2) return treff.index + treff[0].length;
    }
    return -1;
  })();

  if (andreAvsnitt > 0) {
    return `${html.slice(0, andreAvsnitt)}${boks}${html.slice(andreAvsnitt)}`;
  }

  const forsteAvsnitt = html.search(/<\/p>/i);
  if (forsteAvsnitt >= 0) {
    const plass = html.indexOf('</p>', forsteAvsnitt) + 4;
    return `${html.slice(0, plass)}${boks}${html.slice(plass)}`;
  }

  return `${boks}${html}`;
}

/**
 * Finner første bilde-URL i artikkelens HTML-innhold.
 */
export function extractFirstImage(html: string): string | null {
  if (!html) return null;
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

/**
 * Formaterer dato på norsk bokmål (kort eller lang stil).
 */
export function formatNorwegianDate(
  date: Date | string | null | undefined,
  style: 'short' | 'long' = 'short'
): string {
  if (!date) return '';
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) return '';

  return parsed.toLocaleDateString('nb-NO', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  });
}

function parseHexColor(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(cleaned)) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return [r, g, b];
  }
  if (/^[0-9a-f]{6}$/i.test(cleaned)) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
}

function getRelativeLuminance(hex: string): number {
  const rgb = parseHexColor(hex);
  if (!rgb) return 0.15;
  const [r, g, b] = rgb.map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Returnerer true dersom en hex-farge er mørk (luminans < 0.35).
 */
export function isDarkHex(hex: string): boolean {
  return getRelativeLuminance(hex) < 0.35;
}

/**
 * Velger hvit eller nesten-svart tekstfarge med høyest WCAG AA-kontrast mot en bakgrunnsfarge.
 */
export function getContrastInk(hex: string): '#ffffff' | '#111111' {
  const lum = getRelativeLuminance(hex);
  const contrastWhite = (1.0 + 0.05) / (lum + 0.05);
  const contrastDark = (lum + 0.05) / (0.0056 + 0.05);
  return contrastWhite >= contrastDark ? '#ffffff' : '#111111';
}

/**
 * Mediebildene i huben er 1200x675, men forsidens kort tegner dem i 284–475 px
 * (to spalter i hovedspalten) og «Redaksjonens utvalgte» i 596–676 px. Uten
 * srcset henter nettleseren originalen uansett hvor stort kortet er.
 *
 * Huben lager en variant per bredde på `/images/media/<id>?w=<bredde>` og
 * cacher den, så srcset koster ingen ekstra lagring. Breddene er hubens lukkede
 * liste (400/600/800/1200). Lokale filer som `/images/hero.webp` og
 * `/images/art-*.webp` har ingen varianter og får derfor ingen srcset.
 */
const MEDIA_SRCSET_WIDTHS = [400, 600, 800, 1200] as const;

export function mediaSrcSet(src: string | null | undefined): string | undefined {
  if (!src || !src.startsWith('/images/media/')) return undefined;
  const separator = src.includes('?') ? '&' : '?';
  return MEDIA_SRCSET_WIDTHS.map((width) => `${src}${separator}w=${width} ${width}w`).join(', ');
}

/** Kortene i hovedspalten: 8/12-spalte i 1216 px container gir ca. 388 px. */
export const CARD_IMAGE_SIZES =
  '(min-width: 1536px) 442px, (min-width: 1024px) 390px, (min-width: 640px) 46vw, 92vw';

/** «Redaksjonens utvalgte»: to kort over hele containeren, ca. 596 px. */
export const FEATURED_IMAGE_SIZES =
  '(min-width: 1536px) 676px, (min-width: 1024px) 600px, (min-width: 768px) 46vw, 92vw';

/** Hero: hele containeren, 1216 px (1376 px på 2xl). */
export const HERO_IMAGE_SIZES =
  '(min-width: 1536px) 1376px, (min-width: 1024px) 1216px, calc(100vw - 48px)';

/** «Les også» på artikkelsiden: tre kort i max-w-6xl, ca. 368 px. */
export const RELATED_IMAGE_SIZES =
  '(min-width: 1024px) 370px, (min-width: 640px) 46vw, 92vw';
