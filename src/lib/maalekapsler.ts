/**
 * Sletter målekapslene Google Analytics 4 og Google Ads kan ha satt.
 *
 * Brukes to steder: når leseren trekker samtykket tilbake («Endre samtykke» i
 * bunnteksten), og når en side lastes uten at det finnes et «ja» i
 * localStorage. Det andre tilfellet er ikke pynt: GA4 skriptet som alt er lastet
 * kan skrive `_ga_<id>` på nytt under `pagehide`, altså i det øyeblikket siden
 * lastes på nytt etter en tilbaketrekking. Målt 10.12.2026 ble `_ga` borte mens
 * `_ga_T5KB8ZZ8Q3` kom tilbake på den måten.
 *
 * Kapslene kan være satt både med og uten domene og med `SameSite=None`, så
 * hver kapsel forsøkes slettet i alle variantene. Funksjonen gjør ingenting på
 * serveren.
 */
const MAALEKAPSLER = /^(_ga|_gid|_gat|_gcl|_dc_gtm)/;

export function slettMaalekapsler(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const utlop = 'Thu, 01 Jan 1970 00:00:00 GMT';
  const vert = window.location.hostname;
  const grunn = vert.split('.').slice(-2).join('.');
  const domener = ['', `; domain=${vert}`, `; domain=.${vert}`, `; domain=.${grunn}`];

  const navn = document.cookie
    .split(';')
    .map((kapsel) => kapsel.split('=')[0].trim())
    .filter((n) => n && MAALEKAPSLER.test(n));

  for (const kapsel of navn) {
    for (const domene of domener) {
      document.cookie = `${kapsel}=; expires=${utlop}; path=/${domene}`;
      // Secure-varianten kreves for å overskrive en kapsel satt med SameSite=None.
      document.cookie = `${kapsel}=; expires=${utlop}; path=/; Secure; SameSite=None${domene}`;
    }
  }
}
