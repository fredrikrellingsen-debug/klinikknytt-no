# Artikeladresser, samtykke og søketitler

Dette dokumentet beskriver tre ting som henger sammen, og som ble endret
10.12.2026 etter en bestilling fra Fredrik. Endrer du én av dem, må du vite hva
de andre avhenger av.

## 1. Artikkeladresser er lesbare slugs

En artikkel ligger på `https://klinikknytt.no/artikkel/<slug>`, for
eksempel:

```
/artikkel/en-lesbar-slug
```

Slugen lages av tittelen i `src/lib/slug.ts`:

- æ → ae, ø → o, å → a; andre aksenter fjernes.
- Alt annet enn a–z og 0–9 blir bindestrek. Maks 80 tegn, kuttet ved ordgrense,
  og småord som «i», «av» og «og» fjernes fra slutten.
- To artikler med samme tittel får `-2`, `-3` osv., tildelt i id-rekkefølge
  (eldste artikkel beholder grunnslugen).

**Slugen er ikke lagret i databasen.** Den regnes ut fra tittelen ved hvert
oppslag, og kartet bufres i 60 sekunder (`src/lib/artikkelSlug.ts`). Det betyr
at **endrer du tittelen på en publisert sak, endrer adressen seg**. Den gamle
CUID-adressen peker fortsatt riktig (se under), men en gammel slug vil gi 404.
Skal titler kunne endres fritt, må slugen en dag lagres i `Article`-tabellen.

## 2. Gamle CUID-adresser svarer 301

`/artikkel/cmxxxxxxxxxxxxxxxxxxxxxxxx` er ikke borte, men svarer:

```
HTTP/1.1 301 Moved Permanently
location: /artikkel/en-lesbar-slug
```

Kjeden er: `src/proxy.ts` kjenner igjen formen på en CUID og skriver om til
`/kanonisk/<id>`, og `src/app/kanonisk/[id]/route.ts` slår opp saken og svarer
ekte 301. Next sin egen `permanentRedirect` svarer 308, og bestillingen ba om
301.

- Sitemap, `llms.txt`, forsiden, «Les også» og lagrede saker lenker alltid til
  slug-adressen. CUID-adressen brukes ingen steder lenger, bare omdirigeres.
- `/kanonisk/` står i `robots.ts` som `disallow`: den er en omdirigering, ikke
  et mål.

## 3. Samtykke før måling (Consent Mode v2)

- `src/app/layout.tsx` kjører `gtag('consent','default', …)` med alle fire
  kategoriene `denied` **før** noe annet Google-relatert lastes.
- `src/components/SamtykkeAnalyse.tsx` laster ikke `gtag.js` i det hele tatt før
  leseren har trykket «Godta måling». Sier hun nei, lastes ingenting.
- Valget lagres i `localStorage` under `samtykke-analyse`, og
  `src/components/SamtykkeEndre.tsx` (lenken «Endre samtykke» i bunnteksten)
  sletter valget, sletter `_ga`/`_ga_<id>`/`_gid`/`_gcl`-kapslene og laster
  siden på nytt. Kapslene må slettes: et tilbaketrukket samtykke som bare
  stopper ny måling, ville latt `_ga` identifisere nettleseren i opptil to år.
- Personvernerklæringen (§ 3) beskriver målingen og hvordan den trekkes tilbake.

Uten samtykke skal det ikke finnes en eneste forespørsel til
`googletagmanager.com` i nettverksloggen. Det er den enkleste testen.

## 4. Søketitler og metabeskrivelser

- `<title>` settes med `absolute`, uten malen «| Klinikknytt»: Google
  viser nettstedets navn selv, og suffikset spiste 22 av de ca. 60 tegnene
  Google viser. `lagSidetittel` i `src/lib/articleMeta.ts` kutter ved ordgrense
  og bruker den korte delen foran kolon når den er en hel frase.
- Meta-beskrivelsen (`lagMetaBeskrivelse`) kuttes ved siste hele setning når det
  finnes en, ellers ved ordgrense, og avsluttes alltid med punktum. Den bruker
  ikke «…» slik kortene på forsiden gjør.
- Titlene må være unike. Kuttet foran kolon krever minst fem ord, nettopp fordi
  flere saker deler inngangen en kort inngang.
