'use client';

import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  HeartHandshake,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type { ClinicTemplateDemo } from '@/data/klinikkMaler';
import { KlinikkBrandMark } from './KlinikkBrandMarks';

interface KlinikkDemoRendererProps {
  demo: ClinicTemplateDemo;
  accentHex?: string;
  accentSoftHex?: string;
  compact?: boolean;
}

const TANN_FALLBACK_PHOTOS = [
  { src: '/images/klinikk/tannlege-kontor.webp', alt: 'Lyst tannlegekontor i dagslys' },
  { src: '/images/klinikk/klinikk-korridor.webp', alt: 'Moderne klinikk-korridor' },
  { src: '/images/klinikk/konsultasjonsrom.webp', alt: 'Rolig konsultasjonsrom' },
  { src: '/images/klinikk/venterom-skandinavisk.webp', alt: 'Skandinavisk venterom' },
];

export default function KlinikkDemoRenderer({
  demo,
  accentHex,
  accentSoftHex,
  compact = false,
}: KlinikkDemoRendererProps) {
  const accent = accentHex || demo.defaultAccent;
  const accentSoft = accentSoftHex || demo.defaultAccentSoft;

  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(0);

  const container = compact
    ? 'max-w-6xl mx-auto px-4 sm:px-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

  const safeIdx = selectedServiceIdx < demo.services.length ? selectedServiceIdx : 0;
  const activeService = demo.services[safeIdx] || demo.services[0];

  // ===========================================================================
  // MAL 2: FYSIOTERAPI & KIROPRAKTIKK
  // Mørk, moderne prestasjons- og rehab-profil (#090d16), skarpe 0px hjørner,
  // UPPERCASE typografi, interaktiv «Hvor har du vondt?»-velger og 3-stegs forløp
  // ===========================================================================
  if (demo.slug === 'fysio-kiropraktor') {
    return (
      <div className="bg-[#090d16] text-slate-100 font-sans overflow-hidden">
        {/* Topp-ticker for ledige timer */}
        <div style={{ backgroundColor: accent }} className="text-white">
          <div
            className={`${container} py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-black uppercase tracking-wider`}
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-white animate-pulse" />
              {demo.nextSlot.label}: {demo.nextSlot.time}
            </span>
            <span className="opacity-95">{demo.nextSlot.detail}</span>
          </div>
        </div>

        {/* Skarp klinikk-navigasjon (0px hjørner) */}
        <header className="border-b border-white/15 bg-[#0d1322]">
          <div className={`${container} h-[72px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <KlinikkBrandMark
                slug="fysio-kiropraktor"
                short={demo.clinicShort}
                accent={accent}
                size={42}
              />
              <div className="min-w-0">
                <p className="font-black text-base sm:text-lg tracking-tight uppercase text-white leading-none truncate">
                  {demo.clinicName}
                </p>
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] mt-1 truncate">
                  {demo.location} · {demo.demoLabel}
                </p>
              </div>
            </div>

            <nav
              aria-label="Klinikkmeny"
              className="hidden lg:flex items-center gap-7 text-xs font-black uppercase tracking-widest text-slate-300"
            >
              <span className="text-white border-b-2 pb-0.5" style={{ borderColor: accent }}>
                Behandlinger
              </span>
              <span>Hvor gjør det vondt?</span>
              <span>Forløp</span>
              <span>Priser</span>
              <span
                className="inline-flex items-center px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white"
                style={{ backgroundColor: accent }}
              >
                Bestill time
              </span>
            </nav>
          </div>
        </header>

        {/* 1. Full-bleed Rehab-Hero */}
        <section className="relative">
          <img
            src={demo.heroImage}
            alt={demo.heroAlt}
            width={1200}
            height={675}
            className={`w-full object-cover ${compact ? 'h-[360px] sm:h-[420px]' : 'h-[500px] sm:h-[580px]'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/82 to-[#090d16]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent" />

          <div className={`absolute inset-0 flex items-end ${compact ? 'pb-7' : 'pb-12 sm:pb-16'}`}>
            <div className={`${container} w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end`}>
              <div className="lg:col-span-7 space-y-4">
                <p
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em]"
                  style={{ color: accentSoft }}
                >
                  <Activity className="w-4 h-4" aria-hidden="true" />
                  {demo.tagline}
                </p>
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white leading-[1.0]">
                  {demo.heroTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                  {demo.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-white"
                    style={{ backgroundColor: accent }}
                  >
                    Bestill time ({demo.bookingSystem}){' '}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center px-6 py-3.5 text-xs font-black uppercase tracking-widest border border-white/30 bg-black/40 text-white">
                    Se priser &amp; forsikring
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
                {demo.stats.map((st) => (
                  <div
                    key={st.label}
                    className="border border-white/15 bg-[#0e1526]/95 backdrop-blur-md p-4"
                  >
                    <p className="text-xl sm:text-2xl font-black text-white">{st.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interaktiv «Hvor har du vondt?»-velger */}
        <section className={`${container} ${compact ? 'py-10' : 'py-16'} space-y-8`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p
                className="text-xs font-black uppercase tracking-[0.22em]"
                style={{ color: accentSoft }}
              >
                Interaktiv symptomvelger
              </p>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
                Hvor har du vondt?
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {demo.services.map((srv, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={srv.name}
                    type="button"
                    onClick={() => setSelectedServiceIdx(idx)}
                    className="px-4 py-2.5 text-xs font-black uppercase tracking-wider border transition-colors min-h-[42px]"
                    style={{
                      backgroundColor: active ? accent : 'transparent',
                      borderColor: active ? accent : 'rgba(255,255,255,0.22)',
                      color: '#ffffff',
                    }}
                  >
                    {srv.name.split(' &')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 border border-white/15 bg-[#0e1526] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span
                  className="inline-flex items-center px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white"
                  style={{ backgroundColor: accent }}
                >
                  {activeService.duration} · {activeService.price}
                </span>
                <h4 className="text-2xl sm:text-3xl font-black uppercase text-white">
                  {activeService.name}
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeService.summary}
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-2">
                  {activeService.bookingNote}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <span className="text-xs text-slate-300">
                  Ingen henvisning nødvendig · Direkteoppgjør forsikring
                </span>
                <span
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-widest text-white"
                  style={{ backgroundColor: accent }}
                >
                  Bestill vurdering <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* 3-stegs behandlingsforløp */}
            <div className="lg:col-span-5 border border-white/15 bg-[#0d1322] p-6 sm:p-8 space-y-5">
              <p
                className="text-xs font-black uppercase tracking-[0.22em]"
                style={{ color: accentSoft }}
              >
                Vårt behandlingsforløp
              </p>
              <ol className="space-y-4">
                {[
                  {
                    step: '01',
                    title: 'GRUNDIG UNDERSØKELSE',
                    desc: 'Vi kartlegger årsaken til smertene, tester bevegelse og setter klare mål sammen.',
                  },
                  {
                    step: '02',
                    title: 'MÅLRETTET BEHANDLING',
                    desc: 'Kombinasjon av manuell behandling, leddmobilisering og smertelindrende tiltak.',
                  },
                  {
                    step: '03',
                    title: 'AKTIV OPPTREENING',
                    desc: 'Konkret øvelsesprogram i vår egen rehab-sal og på mobil for varig resultat.',
                  },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center text-xs font-black text-white shrink-0"
                      style={{ backgroundColor: accent }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 3. Bildebånd fra klinikk og rehab-sal + priser */}
        <section className="border-t border-white/15 bg-[#0d1322]">
          <div className={`${container} ${compact ? 'py-10' : 'py-14'} space-y-8`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {demo.galleryImages.map((img) => (
                <figure key={img.caption} className="border border-white/15 bg-[#090d16]">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={675}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-black uppercase tracking-wider text-slate-200">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {demo.prices.map((row) => (
                <div
                  key={row.treatment}
                  className="border border-white/15 bg-[#090d16] p-4 space-y-1.5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {row.treatment}
                  </p>
                  <p className="text-xl font-black text-white">{row.price}</p>
                  <p className="text-[11px] text-slate-400">{row.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bunntekst */}
        <footer className="border-t border-white/15 bg-[#060911] py-8">
          <div
            className={`${container} flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400`}
          >
            <div className="space-y-1">
              <p className="font-black uppercase text-white">
                {demo.clinicName} · {demo.demoLabel}
              </p>
              <p>
                {demo.location} · {demo.openingHours}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <span>{demo.demoPhone}</span>
              <span>{demo.demoEmail}</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 3: PRIVATKLINIKK & ALLMENNLEGE
  // Varm sand & hvit (#f3efe9), myke rounded-3xl flater, 2-bilders «Trygge rammer»-
  // galleri, interaktiv avdelingsvelger, kort ventetid og FAQ
  // ===========================================================================
  if (demo.slug === 'privatklinikk') {
    return (
      <div className="bg-[#f3efe9] text-stone-900 font-sans overflow-hidden">
        {/* Topp-navigasjon */}
        <header className="bg-white/90 backdrop-blur-md border-b border-stone-200/80">
          <div className={`${container} h-[74px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <KlinikkBrandMark
                slug="privatklinikk"
                short={demo.clinicShort}
                accent={accent}
                size={42}
              />
              <div className="min-w-0">
                <p className="font-bold text-base sm:text-lg text-stone-900 leading-none truncate">
                  {demo.clinicName}
                </p>
                <p className="text-[11px] text-stone-500 mt-1 truncate">
                  {demo.location} · {demo.demoLabel}
                </p>
              </div>
            </div>

            <nav
              aria-label="Klinikkmeny"
              className="hidden lg:flex items-center gap-7 text-xs font-semibold text-stone-700"
            >
              <span>Avdelinger</span>
              <span>Trygge rammer</span>
              <span>Priser</span>
              <span>Spørsmål &amp; svar</span>
              <span
                className="inline-flex items-center px-5 py-2.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                Bestill legetime
              </span>
            </nav>
          </div>
        </header>

        {/* 1. Editorial Split Hero i varm sand */}
        <section className={`${container} ${compact ? 'py-8' : 'py-12 sm:py-16'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold"
                style={{ backgroundColor: accentSoft, color: accent }}
              >
                <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
                {demo.nextSlot.label} · {demo.nextSlot.time}
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-[1.12]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {demo.heroTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {demo.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <span
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white shadow-sm"
                  style={{ backgroundColor: accent }}
                >
                  Bestill time via {demo.bookingSystem}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white border border-stone-200 text-stone-800">
                  {demo.openingHours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-white">
                <img
                  src={demo.heroImage}
                  alt={demo.heroAlt}
                  width={1200}
                  height={675}
                  className="w-full aspect-[16/10] object-cover"
                />
                <div className="p-4 sm:p-5 grid grid-cols-3 gap-3 bg-white">
                  {demo.stats.map((st) => (
                    <div key={st.label} className="text-center">
                      <p className="text-lg sm:text-xl font-bold text-stone-900">{st.value}</p>
                      <p className="text-[11px] text-stone-500">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interaktiv avdelingsvelger */}
        <section className={`${container} pb-12 sm:pb-16`}>
          <div className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-10 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: accent }}
                >
                  Våre avdelinger
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Velg tjenesten du trenger
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {demo.services.map((srv, idx) => {
                  const active = idx === safeIdx;
                  return (
                    <button
                      key={srv.name}
                      type="button"
                      onClick={() => setSelectedServiceIdx(idx)}
                      className="px-4 py-2 rounded-full text-xs font-bold border transition-colors min-h-[40px]"
                      style={{
                        backgroundColor: active ? accent : '#f8f6f2',
                        borderColor: active ? accent : '#e7e2da',
                        color: active ? '#ffffff' : '#292524',
                      }}
                    >
                      {srv.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
              <div className="lg:col-span-8 rounded-2xl bg-[#f8f6f2] border border-stone-200/70 p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: accentSoft, color: accent }}
                  >
                    {activeService.duration}
                  </span>
                  <span className="text-sm font-bold text-stone-900">{activeService.price}</span>
                </div>
                <h4 className="text-xl font-bold text-stone-900">{activeService.name}</h4>
                <p className="text-sm text-stone-600 leading-relaxed">{activeService.summary}</p>
                <p className="text-xs font-semibold text-stone-500 pt-1">
                  {activeService.bookingNote}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-stone-200 p-6 space-y-3 bg-white">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: accent }}>
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Kort ventetid &amp; trygghet
                </div>
                <p className="text-sm font-semibold text-stone-900">{demo.nextSlot.title}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{demo.nextSlot.detail}</p>
                <span
                  className="inline-flex w-full items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  Velg ledig tidspunkt <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 2-bilders «Trygge rammer»-galleri */}
        <section className={`${container} pb-12 sm:pb-16 space-y-6`}>
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
              Trygge rammer
            </p>
            <h3
              className="text-2xl sm:text-3xl font-bold text-stone-900"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Rolige lokaler med god tid til hver pasient
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {demo.galleryImages.slice(0, 2).map((img) => (
              <figure
                key={img.caption}
                className="rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-sm"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={675}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 sm:p-5 text-sm font-semibold text-stone-800">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 4. Ofte stilte spørsmål */}
        <section className={`${container} pb-14 space-y-5`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            Ofte stilte spørsmål
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {demo.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-3xl bg-white border border-stone-200/80 p-5 sm:p-6 space-y-1.5"
              >
                <h4 className="text-sm font-bold text-stone-900">{faq.q}</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bunntekst */}
        <footer className="border-t border-stone-200 bg-white py-8">
          <div
            className={`${container} flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600`}
          >
            <div>
              <p className="font-bold text-stone-900">
                {demo.clinicName} · {demo.demoLabel}
              </p>
              <p className="mt-0.5">
                {demo.location} · {demo.openingHours}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <span>{demo.demoPhone}</span>
              <span>{demo.demoEmail}</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 4: OPTIKER & LOKALKLINIKK (BENTO-MOSAIKK)
  // Varm kremhvit (#faf8f5), tydelige fargeblokker («Ledig time denne uken» +
  // «Akutt / Drop-in»), 3-bilders klinikk-kollasj, åpningstider, priser & kontakt
  // ===========================================================================
  if (demo.slug === 'optiker-lokalklinikk') {
    return (
      <div className="bg-[#faf8f5] text-stone-900 font-sans overflow-hidden">
        {/* Kompakt toppbar */}
        <header className="bg-white border-b border-stone-200">
          <div className={`${container} h-[70px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <KlinikkBrandMark
                slug="optiker-lokalklinikk"
                short={demo.clinicShort}
                accent={accent}
                size={40}
              />
              <div className="min-w-0">
                <p className="font-black text-base sm:text-lg tracking-tight text-stone-900 leading-none truncate">
                  {demo.clinicName}
                </p>
                <p className="text-[11px] text-stone-500 mt-0.5 truncate">
                  {demo.location} · {demo.demoLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {demo.demoPhone}
              </span>
              <span
                className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                Bestill time
              </span>
            </div>
          </div>
        </header>

        {/* 1. Bento-mosaikk Hero */}
        <section className={`${container} ${compact ? 'py-7' : 'py-10 sm:py-12'} space-y-5`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Hovedkort venstre */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3.5">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: accentSoft, color: accent }}
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  {demo.demoLabel} · {demo.location}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 leading-[1.1]">
                  {demo.heroTitle}
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {demo.heroSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  Bestill synsundersøkelse <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-stone-100 text-stone-800">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {demo.openingHours}
                </span>
              </div>
            </div>

            {/* To fargeblokker høyre */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div
                className="rounded-2xl p-6 text-white flex flex-col justify-between gap-3"
                style={{ backgroundColor: accent }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest opacity-90">
                    Ledig time denne uken
                  </span>
                  <Calendar className="w-4 h-4 opacity-90" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-black leading-snug">{demo.nextSlot.title}</p>
                  <p className="text-xs opacity-90 mt-1">{demo.nextSlot.time}</p>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-stone-900 text-white flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                    Akutt / Drop-in
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-black leading-snug">
                    Gratis brillejustering &amp; rask øyesjekk
                  </p>
                  <p className="text-xs text-stone-300 mt-1">{demo.nextSlot.detail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. 3-bilders klinikk-kollasj */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demo.galleryImages.slice(0, 3).map((img) => (
              <figure
                key={img.caption}
                className="rounded-2xl overflow-hidden bg-white border border-stone-200"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={675}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-bold text-stone-800">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* 3. Priser, tjenester & direkte kontakt */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
              <h3 className="text-lg font-black text-stone-900">Tjenester &amp; veiledende priser</h3>
              <div className="divide-y divide-stone-100">
                {demo.prices.map((row) => (
                  <div
                    key={row.treatment}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-bold text-stone-900">{row.treatment}</p>
                      <p className="text-xs text-stone-500">{row.note}</p>
                    </div>
                    <span className="font-black whitespace-nowrap" style={{ color: accent }}>
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white border border-stone-200 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="text-lg font-black text-stone-900">Åpningstider &amp; kontakt</h3>
                <ul className="space-y-2.5 text-sm text-stone-700">
                  <li className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                    <span>{demo.openingHours}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                    <span>{demo.location} · Trinnfri adkomst i 1. etasje</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                    <span>{demo.demoPhone}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                    <span>{demo.demoEmail}</span>
                  </li>
                </ul>
              </div>
              <div
                className="rounded-xl p-3.5 text-xs leading-relaxed"
                style={{ backgroundColor: accentSoft, color: '#1c1917' }}
              >
                <strong>Enkel adkomst:</strong> 2 minutter fra bussterminalen og gratis kundeparkering rett utenfor inngangen.
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-stone-200 bg-white py-6">
          <div className={`${container} flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500`}>
            <span className="font-bold text-stone-800">
              {demo.clinicName} · {demo.demoLabel}
            </span>
            <span>{demo.location} · {demo.demoEmail}</span>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 1 (STANDARD): KLASSISK TANNKLINIKK
  // Klassisk, tillitsvekkende serif (Georgia), kjølig lys medisinsk palett,
  // 4 fotokort for behandlinger (Undersøkelse, Akutt, Tannpleie, Estetisk),
  // prisoversikt og «Bestill time på nett»
  // ===========================================================================
  return (
    <div className="bg-[#f8fafc] text-slate-900 font-sans overflow-hidden">
      {/* Medisinsk toppstripe */}
      <div className="bg-slate-900 text-slate-200 text-[11px]">
        <div className={`${container} py-2 flex flex-wrap items-center justify-between gap-2`}>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            {demo.location} · {demo.openingHours}
          </span>
          <span className="font-semibold text-white">
            Akutt telefon: {demo.demoPhone} · {demo.demoLabel}
          </span>
        </div>
      </div>

      {/* Klassisk hvit klinikk-header */}
      <header className="bg-white border-b border-slate-200">
        <div className={`${container} h-[76px] flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-3 min-w-0">
            <KlinikkBrandMark
              slug="tannklinikk"
              short={demo.clinicShort}
              accent={accent}
              size={44}
            />
            <div className="min-w-0">
              <p
                className="font-bold text-lg sm:text-xl text-slate-900 leading-none truncate"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {demo.clinicName}
              </p>
              <p className="text-[11px] text-slate-500 mt-1 truncate">
                {demo.demoLabel} · {demo.bookingSystem}
              </p>
            </div>
          </div>

          <nav
            aria-label="Klinikkmeny"
            className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-700"
          >
            <span>Behandlinger</span>
            <span>Prisliste</span>
            <span>Akutt hjelp</span>
            <span>Om klinikken</span>
            <span
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Bestill time på nett
            </span>
          </nav>
        </div>
      </header>

      {/* 1. Lys medisinsk Hero */}
      <section className="bg-white border-b border-slate-200">
        <div
          className={`${container} ${compact ? 'py-8' : 'py-12 sm:py-16'} grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}
        >
          <div className="lg:col-span-6 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
              style={{ backgroundColor: accentSoft, color: accent }}
            >
              <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
              {demo.nextSlot.label}: {demo.nextSlot.time}
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {demo.heroTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {demo.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <span
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-xs sm:text-sm font-bold text-white shadow-sm"
                style={{ backgroundColor: accent }}
              >
                Bestill time på nett <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center px-5 py-3.5 rounded-lg text-xs sm:text-sm font-semibold border border-slate-300 text-slate-800 bg-slate-50">
                Se prisoversikt
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-200">
              {demo.stats.map((st) => (
                <div key={st.label}>
                  <p
                    className="text-lg sm:text-xl font-bold text-slate-900"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    {st.value}
                  </p>
                  <p className="text-[11px] text-slate-500">{st.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src={demo.heroImage}
                alt={demo.heroAlt}
                width={1200}
                height={675}
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Fire fotokort for behandlinger */}
      <section className={`${container} ${compact ? 'py-9' : 'py-14'} space-y-7`}>
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
            Våre behandlinger
          </p>
          <h3
            className="text-2xl sm:text-3xl font-bold text-slate-900"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Alt fra årlig kontroll til akutt hjelp
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {demo.services.slice(0, 4).map((srv, idx) => {
            const fallbackPhoto = TANN_FALLBACK_PHOTOS[idx % TANN_FALLBACK_PHOTOS.length];
            return (
              <article
                key={srv.name}
                className="rounded-xl overflow-hidden bg-white border border-slate-200 flex flex-col shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={srv.image || fallbackPhoto.src}
                    alt={srv.imageAlt || fallbackPhoto.alt}
                    width={1200}
                    height={675}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span style={{ color: accent }}>{srv.duration}</span>
                      <span className="text-slate-900">{srv.price}</span>
                    </div>
                    <h4
                      className="text-base font-bold text-slate-900"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      {srv.name}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{srv.summary}</p>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500 pt-2 border-t border-slate-100">
                    {srv.bookingNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Prisoversikt + trygghetsboks */}
      <section className={`${container} pb-14`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
                Åpne og tydelige priser
              </p>
              <h3
                className="text-2xl font-bold text-slate-900 mt-1"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Veiledende prisoversikt
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {demo.prices.map((row) => (
                <div
                  key={row.treatment}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{row.treatment}</p>
                    <p className="text-xs text-slate-500">{row.note}</p>
                  </div>
                  <span className="font-bold whitespace-nowrap" style={{ color: accent }}>
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-slate-900 text-white p-6 sm:p-8 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Bestill time uten telefonkø
            </p>
            <h3
              className="text-2xl font-bold leading-snug"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {demo.nextSlot.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Direkte kobling mot {demo.bookingSystem}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Skriftlig prisoverslag ved større behandlinger</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Rolige rammer og ekstra tid ved tannlegeskrekk</span>
              </li>
            </ul>
            <span
              className="inline-flex w-full items-center justify-center gap-2 py-3 rounded-lg text-xs sm:text-sm font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              Bestill time på nett <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* Bunntekst */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div
          className={`${container} flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600`}
        >
          <div>
            <p className="font-bold text-slate-900" style={{ fontFamily: 'Georgia, serif' }}>
              {demo.clinicName} · {demo.demoLabel}
            </p>
            <p className="mt-0.5">
              {demo.location} · {demo.openingHours}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <span>{demo.demoPhone}</span>
            <span>{demo.demoEmail}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
