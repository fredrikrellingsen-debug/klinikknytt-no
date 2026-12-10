'use client';

import { useState } from 'react';
import { slettMaalekapsler } from '@/lib/maalekapsler';

/**
 * «Endre samtykke» i bunnteksten.
 *
 * Samtykket som ble gitt i banneret lagres i localStorage. Uten en synlig vei
 * tilbake ville et «ja» eller «nei» vært permanent for leseren. Knappen sletter
 * valget, sletter målekapslene og laster siden på nytt, slik at banneret kommer
 * tilbake og valget kan tas på nytt.
 *
 * Kapslene slettes fordi et tilbaketrukket samtykke ellers bare stopper *ny*
 * måling: `_ga` og `_ga_<id>` ville blitt liggende i opptil to år og fortsatt
 * identifisere nettleseren. Det er ikke det et nei betyr.
 *
 * Valget gjelder måling, ikke noe annet på siden.
 */
const STORAGE_KEY = 'samtykke-analyse';

export default function SamtykkeEndre() {
  const [jobber, setJobber] = useState(false);

  const nullstill = () => {
    setJobber(true);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Uten lagring vises banneret uansett ved neste besøk.
    }
    try {
      slettMaalekapsler();
    } catch {
      // Kapsler kan være sperret i nettleseren; valget er likevel slettet.
    }
    /*
     * Kapselskrivinger behandles asynkront av nettleseren, og GA4 som alt er
     * lastet kan skrive `_ga_<id>` på nytt under `pagehide`. SamtykkeAnalyse
     * rydder derfor også opp når den neste siden lastes uten et «ja»; her gir vi
     * bare nettleseren et øyeblikk før navigasjonen.
     */
    window.setTimeout(() => window.location.reload(), 200);
  };

  return (
    <button
      type="button"
      onClick={nullstill}
      disabled={jobber}
      className="hover:underline min-h-[44px] inline-flex items-center"
      style={{ color: 'inherit' }}
    >
      Endre samtykke
    </button>
  );
}
