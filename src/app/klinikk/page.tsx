import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Coins,
  FileText,
  Globe,
  LayoutGrid,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import KlinikkDemoShowcase from '@/components/klinikk/KlinikkDemoShowcase';
import KlinikkOrderForm from '@/components/klinikk/KlinikkOrderForm';

export const metadata: Metadata = {
  title: 'Nettside for klinikker – 4 900 kr + 690 kr/mnd eks. mva',
  description:
    'Profesjonell hjemmeside for norske tannleger, fysioterapeuter, kiropraktorer, optikere og privatklinikker. 4 ferdige maler, kobling mot PasientSky, HelseRespons, Physica og Opus. 4 900 kr i etablering og 690 kr/mnd eks. mva.',
  alternates: {
    canonical: `https://${SITE_CONFIG.displayDomain}/klinikk`,
  },
  openGraph: {
    title: 'Nettside for klinikker og behandlere | Klinikknytt.no',
    description:
      'Velg mellom 4 gjennomarbeidede maler tilpasset klinikkens profil og fagområde. 4 900 kr i etablering og 690 kr/mnd eks. mva – uten bindingstid.',
    url: `https://${SITE_CONFIG.displayDomain}/klinikk`,
    type: 'website',
    locale: 'nb_NO',
    images: [
      {
        url: '/images/klinikk/tannlege-kontor.webp',
        width: 1200,
        height: 675,
        alt: 'Moderne hjemmeside for norske klinikker fra Klinikknytt.no',
      },
    ],
  },
};

const WHY_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Trygghet og tillit før første time',
    description:
      'Pasienter vurderer klinikken lenge før de ringer eller bestiller. En rolig, moderne og ryddig nettside med ekte bilder av lokaler og behandlere skaper trygghet – særlig for nye pasienter som er usikre eller kjenner på behandlingsfrykt.',
  },
  {
    icon: Search,
    title: 'Bli funnet når pasienter søker lokalt på Google',
    description:
      'Når noen får akutt tannpine, ryggkink eller trenger ny optiker, søker de på Google fra mobilen. Teknisk ryddige sider med riktig strukturdata, rask lastetid og tydelige behandlingsbeskrivelser gir bedre synlighet lokalt.',
  },
  {
    icon: CalendarCheck2,
    title: 'Tydelig kobling til PasientSky, HelseRespons, Physica og Opus',
    description:
      'Pasienter ønsker å bestille time når det passer dem – også på kvelden og i helgene. Vi legger tydelige bestillingsknapper gjennom hele siden som leder rett inn i journalsystemet eller nettbookingen dere allerede bruker.',
  },
  {
    icon: FileText,
    title: 'Ryddig behandlings- og prisoversikt som sparer resepsjonen for telefoner',
    description:
      'Mange telefoner til klinikken handler om enkle spørsmål: priser, åpningstider, parkering, akutt-timer og forsikring. Når alt står tydelig på nettsiden, får pasientene svar med én gang og resepsjonen får roligere dager.',
  },
];

const INCLUDED_ITEMS = [
  'Valg mellom 4 gjennomarbeidede maler for klinikker og behandlere',
  'Tilpasset med klinikkens egen logo, farger, tekst og lokale bilder',
  'Direkte kobling til PasientSky, HelseRespons, Physica, Opus eller annen booking',
  'Ryddig oversikt over behandlinger, priser, åpningstider og akutt-info',
  'Lynrask, mobiltilpasset løsning som laster på under et sekund',
  'Søkemotoroptimalisert oppsett (Google) med strukturert metadata',
  'Sikker drift, SSL-sertifikat (https), personvern og teknisk vedlikehold',
  'Ingen bindingstid – enkel fakturering (vanlig eller EHF) til klinikken',
];

const FAQ_ITEMS = [
  {
    q: 'Hva koster det totalt, og er det noen skjulte kostnader?',
    a: 'Prisen er 4 900 kr i engangsetablering og 690 kr per måned eks. mva. Det dekker oppsett av valgt mal med klinikkens profil, farger, logo og startinnhold, samt løpende drift, SSL og teknisk vedlikehold. Det er ingen bindingstid.',
  },
  {
    q: 'Fungerer siden med vårt eksisterende journalsystem (Opus, Physica, PasientSky, HelseRespons)?',
    a: 'Ja. Nettsiden kobles direkte med tydelige bestillingsknapper til nettbookingen dere allerede bruker, slik at pasientdata alltid forblir trygt inne i deres godkjente journalsystem.',
  },
  {
    q: 'Kan vi beholde vårt eksisterende domene og e-post?',
    a: 'Ja. Vi hjelper dere med å peke eksisterende domene mot den nye nettsiden uten at e-post eller journalsystem berøres. Har dere ikke domene ennå, hjelper vi dere å registrere et.',
  },
  {
    q: 'Hvor raskt kan den nye klinikksiden være klar?',
    a: 'Fordi vi bygger på fire utprøvde maler spesialdesignet for helse og klinikk, setter vi opp et ferdig utkast på få virkedager så snart vi har fått logo, behandlinger, priser og kontaktinfo.',
  },
  {
    q: 'Hva med personvern og sikkerhet for pasientene?',
    a: 'Nettsiden leveres med SSL-kryptering, ren norsk personvernerklæring og uten påtrengende tredjepartssporing. Sensitive helseopplysninger håndteres alltid gjennom deres eget pasient- og bookingsystem.',
  },
];

export default function KlinikkPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Nettside for klinikker og behandlere',
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.siteName,
          url: `https://${SITE_CONFIG.displayDomain}`,
        },
        areaServed: 'NO',
        description:
          'Ferdig oppsatt og driftet hjemmeside for norske tannleger, fysioterapeuter, kiropraktorer, optikere og privatklinikker basert på 4 valgfrie maler.',
        offers: [
          {
            '@type': 'Offer',
            name: 'Etablering og oppsett',
            price: '4900',
            priceCurrency: 'NOK',
          },
          {
            '@type': 'Offer',
            name: 'Månedlig drift og vedlikehold',
            price: '690',
            priceCurrency: 'NOK',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Tilbake-lenke */}
      <div
        className="flex items-center justify-between border-b pb-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider min-h-[44px] hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Tilbake til {SITE_CONFIG.siteName}-magasinet
        </Link>
        <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
          {SITE_CONFIG.displayDomain}/klinikk
        </span>
      </div>

      {/* 1. HERO */}
      <section
        className="rounded-2xl overflow-hidden border shadow-sm"
        style={{
          backgroundColor: 'var(--header-bg)',
          color: 'var(--header-ink)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Hjemmesider for norske klinikker og behandlere
            </span>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              En moderne hjemmeside for klinikken – som gjør det enkelt å bestille time
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Enten dere driver tannklinikk, fysioterapi, kiropraktikk, optikk eller privatklinikk:
              pasientene søker lokalt på mobilen først. Vi leverer en rask, tillitvekkende og ferdig
              driftet nettside basert på fire gjennomprøvde maler – koblet rett mot deres
              timebestilling.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#demoer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Se de 4 demoene
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#bestill"
                className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-sm font-bold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                Be om forslag til vår klinikk
              </a>
            </div>
          </div>

          {/* Priskort rett i hero */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-white text-slate-900 p-6 sm:p-7 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-4">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  Fast og forutsigbar klinikkpris
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight">4 900 kr</span>
                  <span className="text-xs font-semibold text-slate-500">
                    engangsetablering eks. mva
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  + 690 kr/mnd{' '}
                  <span className="font-normal text-slate-500">
                    eks. mva for drift og vedlikehold
                  </span>
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Velg blant 4 ferdige maler – tilpasset klinikkens profil og farger</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Direkte lenking til PasientSky, HelseRespons, Physica eller Opus</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Ingen bindingstid · Klar på få virkedager</span>
                </li>
              </ul>

              <div
                className="rounded-lg p-3.5 text-xs leading-relaxed"
                style={{ backgroundColor: 'var(--accent-soft)', color: '#1e3a8a' }}
              >
                <strong>Enkelt regnestykke:</strong> Én eneste ny pasient eller behandlingsserie til
                2 000–6 000 kr dekker månedsdriften (690 kr/mnd) flere ganger over.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIRE GRUNNER */}
      <section aria-labelledby="hvorfor-klinikkside" className="space-y-8">
        <div className="max-w-3xl space-y-2.5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Hvorfor oppgradere klinikkens hjemmeside?
          </p>
          <h2
            id="hvorfor-klinikkside"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Fire grunner til at moderne klinikker vinner flere pasienter på nett
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Førsteinntrykket på mobilen avgjør ofte hvilken klinikk pasienten velger. En tydelig og
            ryddig nettside gir både flere bestillinger og færre unødvendige telefoner til
            resepsjonen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="rounded-xl border p-6 space-y-3"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className="text-lg font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
                >
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LØNNSOMHETSREGNESTYKKE */}
      <section
        aria-labelledby="lonnsomhet-regnestykke"
        className="rounded-2xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="lg:col-span-7 space-y-3">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <Coins className="w-4 h-4" aria-hidden="true" />
            Lønnsomhet i praksis
          </div>
          <h2
            id="lonnsomhet-regnestykke"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Én ny pasient i måneden betaler nettsiden flere ganger over
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            En tannlegeundersøkelse med behandling, et fysioterapi- eller kiropraktorforløp, eller
            en ny brillekunde ligger typisk mellom 2 000 og 6 000 kr. Med en fast månedsdrift på
            690 kr eks. mva trenger klinikken bare én ekstra pasient fra Google for å gå solid i
            pluss.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className="rounded-xl border p-5 space-y-1"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <p className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
              Månedlig drift
            </p>
            <p className="text-2xl font-black" style={{ color: 'var(--ink)' }}>
              690 kr/mnd
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              8 280 kr/år eks. mva
            </p>
          </div>
          <div
            className="rounded-xl border p-5 space-y-1"
            style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)' }}
          >
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              1 ny pasient / forløp
            </p>
            <p className="text-2xl font-black" style={{ color: 'var(--ink)' }}>
              2 000–6 000 kr
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              Dekker 3–8 mnd drift på én bestilling
            </p>
          </div>
        </div>
      </section>

      {/* 4. DE 4 DEMOENE */}
      <section id="demoer" aria-labelledby="fire-demoer" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl space-y-2.5">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            4 ferdige maler – se live-demo
          </div>
          <h2
            id="fire-demoer"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Velg uttrykket som passer deres klinikk
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Skriv inn navnet på din egen klinikk, velg fagområde og test fargeprofilen direkte i
            alle fire malene – enten i forhåndsvisningen under eller i fullskjerm.
          </p>
        </div>

        <KlinikkDemoShowcase />
      </section>

      {/* 5. ALT INKLUDERT + 3 STEG */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          className="lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-1.5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Alt inkludert i pakken
            </p>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
            >
              Dette får dere for 4 900 kr + 690 kr/mnd
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            {INCLUDED_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5" style={{ color: 'var(--ink)' }}>
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="lg:col-span-5 rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-1.5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Slik kommer dere i gang
            </p>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
            >
              Klare på nett i 3 enkle steg
            </h2>
          </div>

          <ol className="space-y-4">
            {[
              {
                step: '01',
                title: 'Velg en av de 4 malene',
                desc: 'Send inn klinikknavn, ønsket mal og hvilken bookingløsning dere bruker i skjemaet under.',
              },
              {
                step: '02',
                title: 'Vi setter opp et ferdig utkast',
                desc: 'Innen få virkedager får dere en forhåndsvisning med deres profil, behandlinger og priser.',
              },
              {
                step: '03',
                title: 'Godkjenn og publiser på eget domene',
                desc: 'Når alt sitter som det skal, kobler vi siden til klinikkens domene med SSL og sikker drift.',
              },
            ].map((s) => (
              <li key={s.step} className="flex items-start gap-3.5">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white shrink-0"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {s.step}
                </span>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. OFTE STILTE SPØRSMÅL */}
      <section aria-labelledby="faq-klinikk" className="space-y-6">
        <div className="space-y-1.5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Spørsmål og svar
          </p>
          <h2
            id="faq-klinikk"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Ofte stilte spørsmål fra klinikkledere og behandlere
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border p-5 space-y-2"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                {item.q}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BESTILLINGS- / FORESPØRSELSSKJEMA */}
      <section
        id="bestill"
        aria-labelledby="bestill-heading"
        className="scroll-mt-24 rounded-2xl border p-6 sm:p-10 space-y-6"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-2xl space-y-2">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            Kom i gang uten forpliktelser
          </div>
          <h2
            id="bestill-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Be om forslag til klinikken deres
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Fyll ut skjemaet under, så tar vi kontakt innen 1 virkedag. Dere binder dere ikke til
            noe før dere har sett og godkjent forslaget.
          </p>
        </div>

        <div className="max-w-3xl">
          <KlinikkOrderForm />
        </div>

        <div
          className="pt-4 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            Levert av AIChat Norge AS · Org.nr 933 851 222
          </span>
          <span>4 900 kr etablering + 690 kr/mnd eks. mva · Ingen bindingstid</span>
        </div>
      </section>
    </div>
  );
}
