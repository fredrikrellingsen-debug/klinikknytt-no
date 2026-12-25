'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Palette, SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  CLINIC_COLOR_PRESETS,
  CLINIC_TEMPLATES,
  type ClinicTemplateDemo,
} from '@/data/klinikkMaler';
import { buildCustomizedClinicDemo, SPECIALTY_PRESETS } from '@/data/klinikkTilpasning';
import KlinikkDemoRenderer from './KlinikkDemoRenderer';

function FullscreenKlinikkDemoInner({ demo }: { demo: ClinicTemplateDemo }) {
  const searchParams = useSearchParams();
  const initialClinic = searchParams?.get('klinikk') || '';
  const initialSpecialty = searchParams?.get('fag') || 'standard';
  const initialLocation = searchParams?.get('sted') || '';

  const [clinicName, setClinicName] = useState<string>(initialClinic);
  const [specialtyId, setSpecialtyId] = useState<string>(initialSpecialty);
  const [location, setLocation] = useState<string>(initialLocation);
  const [colorIdx, setColorIdx] = useState<number | null>(null);
  const [showCustomizer, setShowCustomizer] = useState<boolean>(true);

  const preset = colorIdx !== null ? CLINIC_COLOR_PRESETS[colorIdx] : null;
  const accentHex = preset ? preset.hex : demo.defaultAccent;
  const accentSoftHex = preset ? preset.soft : demo.defaultAccentSoft;

  const customizedDemo = buildCustomizedClinicDemo(demo, clinicName, specialtyId, location);

  const buildQuery = (extra?: Record<string, string>) => {
    const params = new URLSearchParams();
    if (clinicName.trim()) params.set('klinikk', clinicName.trim());
    if (specialtyId && specialtyId !== 'standard') params.set('fag', specialtyId);
    if (location.trim()) params.set('sted', location.trim());
    if (extra) {
      for (const [k, v] of Object.entries(extra)) params.set(k, v);
    }
    const str = params.toString();
    return str ? `?${str}` : '';
  };

  const orderHref = `/klinikk${buildQuery({ mal: demo.slug })}#bestill`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Slank, mørk demo-verktøylinje helt øverst */}
      <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md text-white border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/klinikk#demoer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tilbake til Klinikknytt.no</span>
              <span className="sm:hidden">Tilbake</span>
            </Link>

            <nav
              aria-label="Bytt demo-mal"
              className="hidden xl:flex items-center gap-1.5 pl-2 border-l border-white/15"
            >
              {CLINIC_TEMPLATES.map((tpl, idx) => {
                const active = tpl.slug === demo.slug;
                return (
                  <Link
                    key={tpl.slug}
                    href={`/klinikk/demo/${tpl.slug}${buildQuery()}`}
                    className="inline-flex items-center min-h-[44px] px-3 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
                    style={{
                      backgroundColor: active ? '#ffffff' : 'transparent',
                      color: active ? '#0f172a' : 'rgba(255,255,255,0.82)',
                    }}
                  >
                    {idx + 1}. {tpl.shortLabel}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowCustomizer((v) => !v)}
              aria-expanded={showCustomizer}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs font-bold border border-white/20 bg-white/10 hover:bg-white/15 text-white transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showCustomizer ? 'Skjul tilpasning' : 'Tilpass til din klinikk'}</span>
            </button>

            <Link
              href={orderHref}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 shrink-0"
              style={{ backgroundColor: '#1d4ed8' }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {clinicName.trim() ? `Bestill for ${clinicName.trim()}` : 'Velg denne malen'}
              </span>
            </Link>
          </div>
        </div>

        {/* Live tilpasning for klinikk */}
        {showCustomizer && (
          <div className="border-t border-white/10 bg-slate-900/95">
            <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold text-slate-300 whitespace-nowrap">
                Prøv med din klinikk:
              </span>

              <input
                type="text"
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
                placeholder="Skriv klinikknavn (f.eks. Solsiden Tannklinikk)"
                aria-label="Klinikknavn i demo"
                maxLength={60}
                className="min-h-[44px] px-3 rounded-md bg-slate-950 border border-white/20 text-white placeholder:text-slate-500 text-base w-48 sm:w-56"
              />

              <select
                value={specialtyId}
                onChange={(e) => setSpecialtyId(e.target.value)}
                aria-label="Velg fagområde i demo"
                className="min-h-[44px] px-2.5 rounded-md bg-slate-950 border border-white/20 text-white text-base"
              >
                {SPECIALTY_PRESETS.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    Fagområde: {sp.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Sted/adresse (valgfritt)"
                aria-label="Sted eller adresse i demo"
                maxLength={60}
                className="hidden md:block min-h-[44px] px-3 rounded-md bg-slate-950 border border-white/20 text-white placeholder:text-slate-500 text-base w-44"
              />

              <div className="flex items-center gap-1.5 pl-1">
                <Palette className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                {CLINIC_COLOR_PRESETS.map((p, idx) => {
                  const isSelected = accentHex === p.hex;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      aria-label={`Test farge ${p.name}`}
                      title={`Test farge: ${p.name}`}
                      className="w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 shrink-0"
                      style={{
                        backgroundColor: p.hex,
                        borderColor: isSelected ? '#ffffff' : 'rgba(255,255,255,0.25)',
                      }}
                    />
                  );
                })}
              </div>

              {(clinicName || specialtyId !== 'standard' || location || colorIdx !== null) && (
                <button
                  type="button"
                  onClick={() => {
                    setClinicName('');
                    setSpecialtyId('standard');
                    setLocation('');
                    setColorIdx(null);
                  }}
                  className="inline-flex items-center gap-1 min-h-[44px] px-1 text-[11px] font-semibold text-slate-400 hover:text-white ml-auto"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Nullstill
                </button>
              )}
            </div>
          </div>
        )}

        {/* Kompakt mal-velger på mobil/nettbrett */}
        <div className="xl:hidden border-t border-white/10 px-3 py-1.5 overflow-x-auto scrollbar-hide">
          <nav aria-label="Bytt demo-mal mobil" className="flex items-center gap-1.5 w-max">
            {CLINIC_TEMPLATES.map((tpl, idx) => {
              const active = tpl.slug === demo.slug;
              return (
                <Link
                  key={tpl.slug}
                  href={`/klinikk/demo/${tpl.slug}${buildQuery()}`}
                  className="inline-flex items-center min-h-[44px] px-3 rounded-full text-xs font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: active ? '#ffffff' : 'rgba(255,255,255,0.08)',
                    color: active ? '#0f172a' : 'rgba(255,255,255,0.85)',
                  }}
                >
                  {idx + 1}. {tpl.shortLabel}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 100 % full-bleed frittstående klinikkside */}
      <div className="flex-1 w-full">
        <KlinikkDemoRenderer
          demo={customizedDemo}
          accentHex={accentHex}
          accentSoftHex={accentSoftHex}
        />
      </div>
    </div>
  );
}

export default function FullscreenKlinikkDemoClient({ demo }: { demo: ClinicTemplateDemo }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <FullscreenKlinikkDemoInner demo={demo} />
    </Suspense>
  );
}
