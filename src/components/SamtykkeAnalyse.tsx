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
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-4"
      role="dialog"
      aria-modal="false"
      aria-label="Samtykke til trafikkmåling"
    >
      <div
        className="mx-auto max-w-3xl border rounded-xl shadow-lg p-4 sm:p-5"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
          <strong>Vi måler trafikk bare hvis du sier ja.</strong> Med samtykke bruker vi
          Google Analytics 4 til å se hvilke saker som leses. Uten samtykke lastes ingenting
          fra Google, og det settes ingen målekapsler. Du kan trekke samtykket tilbake når som
          helst.
        </p>
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => velg('ja')}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full text-sm font-bold transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent, color: accentInk }}
          >
            Godta måling
          </button>
          <button
            type="button"
            onClick={() => velg('nei')}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border text-sm font-bold transition-colors hover:opacity-85"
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
            className="inline-flex items-center min-h-[44px] text-sm font-semibold underline underline-offset-2 hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            Les personvernerklæringen
          </Link>
        </div>
      </div>
    </div>
  );
}
