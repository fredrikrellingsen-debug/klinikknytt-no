import type { ClinicServiceItem, ClinicTemplateDemo, ClinicUpdateItem } from './klinikkMaler';

export interface SpecialtyPreset {
  id: string;
  label: string;
  defaultLocation: string;
  bookingSystem: string;
  heroImage?: string;
  heroAlt?: string;
  tagline: string;
  nextSlotTitle: string;
  services: (clinic: string) => ClinicServiceItem[];
  updates: (clinic: string) => ClinicUpdateItem[];
}

export const SPECIALTY_PRESETS: SpecialtyPreset[] = [
  {
    id: 'standard',
    label: 'Standard for malen',
    defaultLocation: '',
    bookingSystem: '',
    tagline: '',
    nextSlotTitle: '',
    services: () => [],
    updates: () => [],
  },
  {
    id: 'tannklinikk',
    label: 'Tannklinikk',
    defaultLocation: 'Sentrum Tannhelsesenter',
    bookingSystem: 'Opus / PasientSky',
    heroImage: '/images/klinikk/tannlege-kontor.webp',
    heroAlt: 'Lyst moderne norsk tannlegekontor med behandlingsstol og dagslys',
    tagline: 'Skånsom og moderne tannbehandling med tydelige priser',
    nextSlotTitle: 'Årlig undersøkelse med røntgen og rens',
    services: () => [
      {
        name: 'Undersøkelse & røntgen',
        duration: '40 min',
        price: '1 190 kr',
        summary: 'Komplett sjekk av tenner og tannkjøtt, to digitale røntgenbilder og lett rens.',
        bookingNote: 'Tydelig prisoverslag før eventuell behandling',
        image: '/images/klinikk/tannlege-kontor.webp',
        imageAlt: 'Moderne tannlegekontor',
      },
      {
        name: 'Akutt tannlege',
        duration: '30–45 min',
        price: 'Fra 990 kr',
        summary: 'Daglige akuttimer for tannpine, knekt tann eller mistet fylling.',
        bookingNote: 'Ofte time samme dag',
        image: '/images/klinikk/klinikk-korridor.webp',
        imageAlt: 'Lys klinikk-korridor',
      },
      {
        name: 'Tannpleie & puss',
        duration: '45 min',
        price: '1 050 kr',
        summary: 'Skånsom fjerning av tannstein og misfarging med grundig oppfølging.',
        bookingNote: 'Skånsomt også for ising',
        image: '/images/klinikk/konsultasjonsrom.webp',
        imageAlt: 'Konsultasjonsrom i dagslys',
      },
      {
        name: 'Estetisk & kroner',
        duration: 'Konsultasjon',
        price: 'Etter overslag',
        summary: 'Porselenskroner, fasetter og bleking med skriftlig plan på forhånd.',
        bookingNote: 'Uforpliktende vurderingstime',
        image: '/images/klinikk/venterom-skandinavisk.webp',
        imageAlt: 'Skandinavisk venterom',
      },
    ],
    updates: (clinic) => [
      {
        title: `Slik tar ${clinic} ekstra hensyn til pasienter med tannlegeskrekk`,
        category: 'Pasientinfo',
        date: '14. nov',
        excerpt: 'Vi setter av god tid til første møte og forklarer hvert steg rolig før vi begynner.',
      },
      {
        title: 'Husk årlig kontroll for å forebygge kostbare skader',
        category: 'Tannhelse',
        date: '5. nov',
        excerpt: 'Små begynnende hull oppdages tidlig med digitale røntgenbilder og kan ofte forebygges helt.',
      },
    ],
  },
  {
    id: 'fysio-kiropraktor',
    label: 'Fysioterapi & Kiropraktor',
    defaultLocation: 'Helse- og treningssenteret',
    bookingSystem: 'Physica / PasientSky',
    heroImage: '/images/klinikk/fysio-treningsrom.webp',
    heroAlt: 'Moderne fysioterapi- og treningsrom med behandlingsbenk og dagslys',
    tagline: 'Grundig undersøkelse, manuell behandling og aktiv opptrening',
    nextSlotTitle: 'Førstegangskonsultasjon fysioterapi / kiropraktikk',
    services: () => [
      {
        name: 'Rygg & korsrygg',
        duration: '45 min',
        price: '890 kr',
        summary: 'Undersøkelse og behandling ved akutte ryggkink, prolaps eller langvarige korsryggplager.',
        bookingNote: 'Ingen henvisning nødvendig',
      },
      {
        name: 'Nakke & hodepine',
        duration: '45 min',
        price: '890 kr',
        summary: 'Behandling av spenningshodepine, kontornakke og stivhet mellom skulderbladene.',
        bookingNote: 'Inkluderer konkrete øvelser',
      },
      {
        name: 'Skulder & arm',
        duration: '45 min',
        price: '890 kr',
        summary: 'Funksjonell kartlegging og gradvis opptrening ved senebetennelse og belastningsskader.',
        bookingNote: 'Tilpasset jobb og fritid',
      },
      {
        name: 'Kne & idrettsskader',
        duration: '50 min',
        price: '950 kr',
        summary: 'Rehabilitering etter løpeskader, overtråkk og kneoperasjoner i egen treningssal.',
        bookingNote: 'Direkteoppgjør med forsikring',
      },
    ],
    updates: (clinic) => [
      {
        title: `Kort ventetid på akutte rygg- og nakkeplager hos ${clinic}`,
        category: 'Behandling',
        date: '13. nov',
        excerpt: 'Vi holder av daglige timer slik at du kommer raskt i gang med riktig tiltak.',
      },
      {
        title: 'Tre enkle mobilitetsøvelser for deg som sitter mye foran skjerm',
        category: 'Øvelser',
        date: '3. nov',
        excerpt: 'Fem minutter midt på dagen kan gjøre stor forskjell for nakke og korsrygg.',
      },
    ],
  },
  {
    id: 'privatklinikk',
    label: 'Privatklinikk / Lege',
    defaultLocation: 'Medisinsk senter',
    bookingSystem: 'PasientSky / HelseRespons',
    heroImage: '/images/klinikk/privatklinikk-resepsjon.webp',
    heroAlt: 'Stilren resepsjon i moderne nordisk privatklinikk',
    tagline: 'Kort ventetid, god tid til samtale og trygge medisinske rammer',
    nextSlotTitle: 'Allmennlegetime eller utvidet helsesjekk',
    services: () => [
      {
        name: 'Allmennlege',
        duration: '30 min',
        price: '990 kr',
        summary: 'Grundig konsultasjon uten lang ventetid, inkludert resept og henvisning ved behov.',
        bookingNote: 'Du beholder din faste lege',
      },
      {
        name: 'Hud & Vaksine',
        duration: '25 min',
        price: 'Fra 590 kr',
        summary: 'Føflekksjekk, hudvurdering og oppdatering av reise- og sesongvaksiner.',
        bookingNote: 'Rask oppfølging',
      },
      {
        name: 'Bedriftshelse',
        duration: 'Avtale',
        price: 'Etter avtale',
        summary: 'Forebyggende helsesjekk og rådgivning for lokale virksomheter.',
        bookingNote: 'Skreddersydd oppfølging',
      },
      {
        name: 'Blodprøver',
        duration: '20 min',
        price: 'Fra 1 290 kr',
        summary: 'Utvidet blodprøvepanel med skriftlig legegjennomgang i pasientportalen.',
        bookingNote: 'Svar innen 2–4 virkedager',
      },
    ],
    updates: (clinic) => [
      {
        title: `Ledige timer til helsesjekk og blodprøver hos ${clinic}`,
        category: 'Helsesjekk',
        date: '11. nov',
        excerpt: 'Få full oversikt over sentrale helseverdier og personlig gjennomgang med lege.',
      },
      {
        title: 'Slik foregår en trygg videokonsultasjon',
        category: 'Digitalt',
        date: '2. nov',
        excerpt: 'Enkel innlogging med BankID for resepter, oppfølging og enkle vurderinger.',
      },
    ],
  },
  {
    id: 'naprapat-osteopat',
    label: 'Naprapat & Osteopat',
    defaultLocation: 'Klinikk for muskel og ledd',
    bookingSystem: 'PasientSky / Online booking',
    heroImage: '/images/klinikk/konsultasjonsrom.webp',
    heroAlt: 'Rolig og lyst behandlings- og konsultasjonsrom i skandinavisk stil',
    tagline: 'Helhetlig behandling av muskel-, ledd- og belastningsplager',
    nextSlotTitle: 'Førstegangskonsultasjon muskel- og leddbehandling',
    services: () => [
      {
        name: 'Rygg & bekken',
        duration: '45 min',
        price: '890 kr',
        summary: 'Helhetlig undersøkelse og manuell behandling ved stivhet, bekkenplager og korsryggsmerter.',
        bookingNote: 'Skånsomme og effektive teknikker',
      },
      {
        name: 'Nakke, kjeve & hodepine',
        duration: '45 min',
        price: '890 kr',
        summary: 'Behandling av muskelspenninger, kjeveplager og stressrelatert hodepine.',
        bookingNote: 'Individuell oppfølging',
      },
      {
        name: 'Belastning & kontorkropp',
        duration: '45 min',
        price: '850 kr',
        summary: 'Løser opp stive skuldre, brystrygg og underarmer med råd for ergonomi i hverdagen.',
        bookingNote: 'Ingen henvisning kreves',
      },
      {
        name: 'Forebyggende oppfølging',
        duration: '30 min',
        price: '690 kr',
        summary: 'Regelmessig behandling og tilpassede hjemmeøvelser for å holde kroppen smidig.',
        bookingNote: 'Bestill direkte på nett',
      },
    ],
    updates: (clinic) => [
      {
        title: `Helhetlig tilnærming til muskel- og skjelettplager hos ${clinic}`,
        category: 'Behandling',
        date: '12. nov',
        excerpt: 'Vi ser sammenhengen mellom pust, holdning, søvn og fysisk belastning i hverdagen.',
      },
    ],
  },
  {
    id: 'optiker-syn',
    label: 'Optiker & Syn',
    defaultLocation: 'Handlegata, 1. etasje',
    bookingSystem: 'Online booking / Telefon',
    heroImage: '/images/klinikk/optiker-butikk.webp',
    heroAlt: 'Moderne skandinavisk optikerbutikk med briller på eikehyller',
    tagline: 'Grundige synsundersøkelser, briller og kontaktlinser med lokal service',
    nextSlotTitle: 'Utvidet synsundersøkelse med netthinnebilde',
    services: () => [
      {
        name: 'Utvidet synsundersøkelse',
        duration: '45 min',
        price: '790 kr',
        summary: 'Styrkemåling, trykkmåling og netthinnebilde for trygg oppfølging av øyehelsen.',
        bookingNote: 'God tid til spørsmål',
      },
      {
        name: 'Kontaktlinsekontroll',
        duration: '30 min',
        price: '590 kr',
        summary: 'Tilpasning av dagslinser, månedslinser og progressive linser for optimal komfort.',
        bookingNote: 'Prøvelinser inkludert',
      },
      {
        name: 'Databriller & arbeidsattest',
        duration: '35 min',
        price: '650 kr',
        summary: 'Skreddersydde briller for skjermarbeid med dokumentasjon til arbeidsgiver.',
        bookingNote: 'Populær for kontoransatte',
      },
      {
        name: 'Drop-in brillejustering',
        duration: '15 min',
        price: '0 kr',
        summary: 'Rens, justering av stenger og bytte av neseputer mens du venter.',
        bookingNote: 'Velkommen innom i åpningstiden',
      },
    ],
    updates: (clinic) => [
      {
        title: `Høstens brillekolleksjon er på plass hos ${clinic}`,
        category: 'Nyheter',
        date: '9. nov',
        excerpt: 'Lette innfatninger i titan og acetat tilpasset nordisk ansiktsform.',
      },
    ],
  },
];

export function deriveClinicShort(name: string, fallback: string): string {
  const cleaned = name.trim();
  if (!cleaned) return fallback;
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, 3).toUpperCase();
  }
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function slugifyClinicDomain(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base ? `${base}.no` : 'klinikk-demo.no';
}

export function buildCustomizedClinicDemo(
  base: ClinicTemplateDemo,
  customClinicName?: string,
  customSpecialtyId?: string,
  customLocation?: string
): ClinicTemplateDemo {
  const clinicName = customClinicName?.trim() || base.clinicName;
  const isCustomClinic = Boolean(customClinicName?.trim());
  const specialty = SPECIALTY_PRESETS.find((s) => s.id === customSpecialtyId);
  const useSpecialty = Boolean(specialty && specialty.id !== 'standard');

  const domain = isCustomClinic
    ? slugifyClinicDomain(clinicName)
    : base.demoEmail.split('@')[1] || 'klinikk-demo.no';
  const clinicShort = isCustomClinic
    ? deriveClinicShort(clinicName, base.clinicShort)
    : base.clinicShort;
  const location =
    customLocation?.trim() ||
    (useSpecialty && specialty?.defaultLocation ? specialty.defaultLocation : base.location);

  const tagline = useSpecialty && specialty?.tagline ? specialty.tagline : base.tagline;

  let heroTitle = base.heroTitle;
  if (isCustomClinic || useSpecialty) {
    if (base.slug === 'fysio-kiropraktor') {
      heroTitle = `AKTIV BEHANDLING OG KORT VENTETID HOS ${clinicName.toUpperCase()}`;
    } else if (base.slug === 'privatklinikk') {
      heroTitle = `Trygg oppfølging og kort ventetid hos ${clinicName}`;
    } else if (base.slug === 'optiker-lokalklinikk') {
      heroTitle = `Personlig oppfølging og ledige timer hos ${clinicName}`;
    } else {
      heroTitle = `Velkommen til ${clinicName}`;
    }
  }

  const heroSubtitle =
    isCustomClinic || useSpecialty
      ? `Hos ${clinicName} finner du tydelig oversikt over behandlinger, priser, åpningstider og enkel timebestilling på nett${useSpecialty && specialty ? ` innen ${specialty.label.toLowerCase()}` : ''}.`
      : base.heroSubtitle;

  const services = useSpecialty && specialty ? specialty.services(clinicName) : base.services;
  const updates =
    useSpecialty && specialty
      ? specialty.updates(clinicName)
      : isCustomClinic
      ? base.updates.map((u) => ({
          ...u,
          title: u.title.replace(base.clinicName, clinicName),
        }))
      : base.updates;

  const nextSlot = {
    ...base.nextSlot,
    title: useSpecialty && specialty?.nextSlotTitle ? specialty.nextSlotTitle : base.nextSlot.title,
  };

  return {
    ...base,
    clinicName,
    clinicShort,
    demoLabel: isCustomClinic ? 'Din forhåndsvisning (Demoklinikk)' : base.demoLabel,
    location,
    tagline,
    heroTitle,
    heroSubtitle,
    heroImage: useSpecialty && specialty?.heroImage ? specialty.heroImage : base.heroImage,
    heroAlt: useSpecialty && specialty?.heroAlt ? specialty.heroAlt : base.heroAlt,
    bookingSystem:
      useSpecialty && specialty?.bookingSystem ? specialty.bookingSystem : base.bookingSystem,
    demoEmail: `post@${domain}`,
    nextSlot,
    services,
    updates,
  };
}
