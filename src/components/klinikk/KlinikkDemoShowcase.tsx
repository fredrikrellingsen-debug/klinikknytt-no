'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ExternalLink,
  Monitor,
  Palette,
  Smartphone,
  ArrowDown,
  Sparkles,
} from 'lucide-react';
import {
  CLINIC_COLOR_PRESETS,
  CLINIC_TEMPLATES,
  type ClinicTemplateSlug,
} from '@/data/klinikkMaler';
import { buildCustomizedClinicDemo, SPECIALTY_PRESETS } from '@/data/klinikkTilpasning';
import KlinikkDemoRenderer from './KlinikkDemoRenderer';

export default function KlinikkDemoShowcase() {
  const [activeSlug, setActiveSlug] = useState<ClinicTemplateSlug>('tannklinikk');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [customColorIdx, setCustomColorIdx] = useState<number | null>(null);
  const [clinicName, setClinicName] = useState<string>('');
  const [specialtyId, setSpecialtyId] = useState<string>('standard');

  const baseDemo =
    CLINIC_TEMPLATES.find((t) => t.slug === activeSlug) || CLINIC_TEMPLATES[0];
  const activeDemo = buildCustomizedClinicDemo(baseDemo, clinicName, specialtyId);

  const activePreset = customColorIdx !== null ? CLINIC_COLOR_PRESETS[customColorIdx] : null;
  const accentHex = activePreset ? activePreset.hex : activeDemo.defaultAccent;
  const accentSoftHex = activePreset ? activePreset.soft : activeDemo.defaultAccentSoft;

  const handleSelectTemplate = (slug: ClinicTemplateSlug) => {
    setActiveSlug(slug);
    setCustomColorIdx(null);
  };

  const buildDemoQuery = (extra?: Record<string, string>) => {
    const params = new URLSearchParams();
    if (clinicName.trim()) params.set('klinikk', clinicName.trim());
    if (specialtyId && specialtyId !== 'standard') params.set('fag', specialtyId);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) params.set(k, v);
    }
    const str = params.toString();
    return str ? `?${str}` : '';
  };

  return (
    <div className="space-y-10">
      {/* Live tilpasningslinje */}
      <div
        className="rounded-2xl border p-5 sm:p-6 space-y-4"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
              Test demoene med navnet på din egen klinikk og fagområde
            </h3>
          </div>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>
            Oppdateres direkte i forhåndsvisningen og fullskjerm-demoene
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-4">
            <label htmlFor="showcase-clinic-name" className="sr-only">
              Skriv inn klinikknavn
            </label>
            <input
              id="showcase-clinic-name"
              type="text"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              placeholder="Skriv inn klinikknavn (f.eks. Solsiden Tannklinikk)"
              maxLength={60}
              className="w-full min-h-[44px] px-3.5 rounded-lg border text-base"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            />
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="showcase-specialty" className="sr-only">
              Velg fagområde
            </label>
            <select
              id="showcase-specialty"
              value={specialtyId}
              onChange={(e) => setSpecialtyId(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-lg border text-base"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            >
              {SPECIALTY_PRESETS.map((sp) => (
                <option key={sp.id} value={sp.id}>
                  Fagområde: {sp.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-5 flex flex-wrap items-center gap-2 justify-start lg:justify-end">
            <Palette className="w-4 h-4 shrink-0" style={{ color: 'var(--muted)' }} aria-hidden="true" />
            {CLINIC_COLOR_PRESETS.map((preset, idx) => {
              const isSelected = accentHex === preset.hex;
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setCustomColorIdx(idx)}
                  aria-label={`Velg farge ${preset.name}`}
                  title={preset.name}
                  className="w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 shrink-0"
                  style={{
                    backgroundColor: preset.hex,
                    borderColor: isSelected ? '#0f172a' : '#ffffff',
                    boxShadow: isSelected ? '0 0 0 2px #0f172a' : '0 0 0 1px rgba(0,0,0,0.18)',
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 oversiktskort – én per mal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLINIC_TEMPLATES.map((tpl, index) => {
          const isSelected = tpl.slug === activeSlug;
          return (
            <article
              key={tpl.slug}
              className="rounded-xl border overflow-hidden flex flex-col transition-shadow hover:shadow-md"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                boxShadow: isSelected ? '0 0 0 1px var(--accent)' : undefined,
              }}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                <img
                  src={tpl.heroImage}
                  alt={tpl.heroAlt}
                  width={1200}
                  height={675}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: tpl.defaultAccent }}
                  >
                    Mal {index + 1} · {tpl.shortLabel}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider opacity-85">
                    {clinicName.trim()
                      ? `Forhåndsvisning for ${clinicName.trim()}`
                      : `Demoklinikk: ${tpl.clinicName}`}
                  </p>
                  <h3
                    className="text-xl font-bold leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {tpl.templateName}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    Passer best for: {tpl.bestFor}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {tpl.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {tpl.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed"
                        style={{ color: 'var(--ink)' }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: tpl.defaultAccent }}
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="pt-4 border-t flex flex-wrap items-center gap-2.5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectTemplate(tpl.slug);
                      document
                        .getElementById('live-forhandsvisning')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg text-xs font-bold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg)',
                      color: isSelected ? '#ffffff' : 'var(--ink)',
                      border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                    }}
                  >
                    {isSelected ? 'Vises under' : 'Forhåndsvis her'}
                  </button>

                  <Link
                    href={`/klinikk/demo/${tpl.slug}${buildDemoQuery()}`}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: tpl.defaultAccent }}
                  >
                    Åpne fullskjerm-demo
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interaktiv live-forhåndsvisning rett på siden */}
      <div
        id="live-forhandsvisning"
        className="scroll-mt-24 rounded-2xl border overflow-hidden shadow-sm"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div
          className="p-4 sm:p-5 border-b space-y-4"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <p
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: 'var(--accent)' }}
              >
                Interaktiv forhåndsvisning
              </p>
              <h3
                className="text-lg sm:text-xl font-bold"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
              >
                {clinicName.trim()
                  ? `Slik kan nettsiden til ${clinicName.trim()} se ut`
                  : 'Bla gjennom en komplett klinikkside rett her'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CLINIC_TEMPLATES.map((tpl) => {
                const active = tpl.slug === activeSlug;
                return (
                  <button
                    key={tpl.slug}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.slug)}
                    className="min-h-[40px] px-3.5 rounded-full text-xs font-bold border transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      color: active ? '#ffffff' : 'var(--ink)',
                    }}
                  >
                    {tpl.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                aria-label="Desktop-visning"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: viewport === 'desktop' ? 'var(--accent)' : 'transparent',
                  color: viewport === 'desktop' ? '#ffffff' : 'var(--muted)',
                }}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                PC
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                aria-label="Mobilvisning"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: viewport === 'mobile' ? 'var(--accent)' : 'transparent',
                  color: viewport === 'mobile' ? '#ffffff' : 'var(--muted)',
                }}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                Mobil
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/klinikk/demo/${activeDemo.slug}${buildDemoQuery()}`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg text-xs font-bold border transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              >
                Åpne fullskjerm-demo
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <a
                href={`${buildDemoQuery({ mal: activeDemo.slug })}#bestill`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Velg denne malen
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Nettleserramme med selve demoen */}
        <div className="p-3 sm:p-6 bg-slate-200/70">
          <div
            className={`mx-auto rounded-xl border border-slate-300 shadow-lg overflow-hidden bg-white transition-all duration-300 ${
              viewport === 'mobile' ? 'max-w-[390px]' : 'w-full'
            }`}
          >
            <div className="bg-slate-100 border-b border-slate-200 px-3.5 py-2 flex items-center justify-between gap-3 text-[11px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              </div>
              <span className="truncate font-mono text-[11px] bg-white border border-slate-200 rounded px-2.5 py-0.5 text-slate-600">
                https://{activeDemo.demoEmail.split('@')[1] || 'din-klinikk.no'}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Live-demo
              </span>
            </div>

            <KlinikkDemoRenderer
              demo={activeDemo}
              accentHex={accentHex}
              accentSoftHex={accentSoftHex}
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}
