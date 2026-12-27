'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { getContrastInk } from '@/lib/articleMeta';
import { slettMaalekapsler } from '@/lib/maalekapsler';

/**
 * Samtykkeport for Google Analytics 4 (Consent Mode v2, ekomloven).
 *
 * Rekkefølgen er hele poenget og kan ikke byttes om:
 *
 * 1. `layout.tsx` setter `gtag('consent','default', …)` med alle fire
 *    kategoriene `denied` FØR noe annet Google-relatert lastes.
 * 2. Denne komponenten laster ikke `gtag.js` i det hele tatt før leseren har
 *    trykket «Godta måling». Uten samtykke går det altså ingen forespørsel til
 *    Google, og crawler- og bot-trafikk blir ikke målt som lesere. Det var
 *    nettopp den støyen som ga 1-6 sekunders snittid og 82-98 % fluktfrekvens.
 * 3. Når samtykket gis, sendes `consent','update'` med `analytics_storage:
 *    granted` før `config`, og valget lagres lokalt slik at banneret ikke
 *    dukker opp igjen.
 *
 * Valget kan trekkes tilbake via «Endre samtykke» i bunnteksten
 * (`SamtykkeEndre`), som sletter valget og laster siden på nytt.
 */

const STORAGE_KEY = 'samtykke-analyse';

type Valg = 'ukjent' | 'ja' | 'nei';

export default function SamtykkeAnalyse({
  gaId,
  accent = '#1e3a8a',
}: {
  gaId: string;
  /** Magasinets aksentfarge, slik at banneret følger sidens profil. */
  accent?: string;
}) {
  const [valg, setValg] = useState<Valg>('ukjent');

  useEffect(() => {
    try {
      const lagret = window.localStorage.getItem(STORAGE_KEY);
      if (lagret === 'ja' || lagret === 'nei') setValg(lagret);
      /*
       * Uten et «ja» skal det ikke ligge målekapsler igjen. De kan være satt
       * før leseren trakk samtykket tilbake, og GA4 kan ha skrevet `_ga_<id>`
       * på nytt under `pagehide` — altså i det øyeblikket den forrige siden
       * ble lastet på nytt (målt 10.12.2026).
       */
      if (lagret !== 'ja') slettMaalekapsler();
    } catch {
      // localStorage kan mangle i privat modus; da vises banneret hver gang.
    }
  }, []);

  const velg = (nytt: 'ja' | 'nei') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nytt);
    } catch {
      // Valget gjelder denne sidevisningen selv om lagring ikke er mulig.
    }
    setValg(nytt);
  };

  if (valg === 'ja') {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script
          id="ga4-samtykke"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html:
              `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}` +
              `gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',` +
              `ad_personalization:'denied',analytics_storage:'granted'});` +
              `gtag('js',new Date());gtag('config','${gaId}');`,
          }}
        />
      </>
    );
  }

  if (valg === 'nei') return null;

  const accentInk = getContrastInk(accent);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[70]"
      role="dialog"
      aria-modal="false"
      aria-label="Samtykke til trafikkmåling"
    >
      <div
        className="w-full border-t shadow-lg px-3 py-2.5 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <p className="text-xs sm:text-sm leading-snug sm:leading-relaxed flex-1 min-w-0" style={{ color: 'var(--ink)' }}>
          <strong>Vi måler trafikk bare hvis du sier ja.</strong> Med samtykke bruker vi
          Google Analytics 4 til å se hvilke saker som leses. Uten samtykke lastes ingenting
          fra Google, og det settes ingen målekapsler. Du kan trekke samtykket tilbake når som
          helst.
        </p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => velg('ja')}
            className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-bold transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent, color: accentInk }}
          >
            Godta måling
          </button>
          <button
            type="button"
            onClick={() => velg('nei')}
            className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-full border text-xs sm:text-sm font-bold transition-colors hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            Avslå
          </button>
          <Link
            href="/personvern"
            className="inline-flex items-center min-h-[40px] text-xs sm:text-sm font-semibold underline underline-offset-2 hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            Les personvernerklæringen
          </Link>
        </div>
      </div>
    </div>
  );
}
