export type ClinicTemplateSlug =
  | 'tannklinikk'
  | 'fysio-kiropraktor'
  | 'privatklinikk'
  | 'optiker-lokalklinikk';

export interface ClinicServiceItem {
  name: string;
  duration: string;
  price: string;
  summary: string;
  bookingNote: string;
  image?: string;
  imageAlt?: string;
}

export interface ClinicUpdateItem {
  title: string;
  category: string;
  date: string;
  excerpt: string;
}

export interface ClinicPriceRow {
  treatment: string;
  price: string;
  note: string;
}

export interface ClinicFaqItem {
  q: string;
  a: string;
}

export interface ClinicTemplateDemo {
  slug: ClinicTemplateSlug;
  templateName: string;
  shortLabel: string;
  bestFor: string;
  summary: string;
  highlights: string[];
  clinicName: string;
  clinicShort: string;
  demoLabel: string;
  location: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  defaultAccent: string;
  defaultAccentSoft: string;
  darkHero: boolean;
  demoEmail: string;
  demoPhone: string;
  openingHours: string;
  bookingSystem: string;
  nextSlot: {
    label: string;
    title: string;
    time: string;
    detail: string;
  };
  stats: { label: string; value: string }[];
  services: ClinicServiceItem[];
  prices: ClinicPriceRow[];
  updates: ClinicUpdateItem[];
  faqs: ClinicFaqItem[];
}

export const CLINIC_COLOR_PRESETS = [
  { name: 'Klinikkblå', hex: '#1d4ed8', soft: '#dbeafe' },
  { name: 'Fjord-teal', hex: '#0f766e', soft: '#ccfbf1' },
  { name: 'Medisinsk marine', hex: '#1e3a8a', soft: '#dbeafe' },
  { name: 'Skoggrønn', hex: '#15803d', soft: '#dcfce7' },
  { name: 'Varm terrakotta', hex: '#9a3412', soft: '#ffedd5' },
  { name: 'Skifergrå', hex: '#334155', soft: '#e2e8f0' },
] as const;

export const CLINIC_TEMPLATES: ClinicTemplateDemo[] = [
  {
    slug: 'tannklinikk',
    templateName: 'Klassisk Tannklinikk',
    shortLabel: 'Tannklinikk',
    bestFor: 'Tannleger, tannpleiere, kjeveortopeder og tannhelseklinikker',
    summary:
      'Klassisk, tillitsvekkende serif-profil i kjølig lys medisinsk palett med fire fotokort for behandlinger, tydelig prisoversikt og direkte inngang til nettbestilling.',
    highlights: [
      'Fire behandlingskort med foto: Undersøkelse, Akutt, Tannpleie og Estetisk',
      'Ryddig veiledende prisliste som fjerner usikkerhet før første time',
      'Tydelig «Bestill time på nett»-kobling mot Opus, PasientSky eller HelseRespons',
    ],
    clinicName: 'Fjordbyen Tannklinikk',
    clinicShort: 'FT',
    demoLabel: 'Demoklinikk',
    location: 'Storgata 14, Fjordbyen',
    tagline: 'Rolig, skånsom og moderne tannbehandling for hele familien',
    heroTitle: 'Trygg tannbehandling i lyse og rolige rammer',
    heroSubtitle:
      'Hos Fjordbyen Tannklinikk får du god tid, tydelig prisoverslag før behandling og rask hjelp ved akutt tannpine. Bestill time direkte på nett – helt uten telefonkø.',
    heroImage: '/images/klinikk/tannlege-kontor.webp',
    heroAlt: 'Lyst moderne norsk tannlegekontor med ergonomisk behandlingsstol og dagslys',
    galleryImages: [
      {
        src: '/images/klinikk/tannlege-kontor.webp',
        alt: 'Moderne tannlegekontor med dagslys og lyse overflater',
        caption: 'Undersøkelse & røntgen',
      },
      {
        src: '/images/klinikk/klinikk-korridor.webp',
        alt: 'Lys nordisk klinikk-korridor med glassvegger og eikedetaljer',
        caption: 'Akutt tannlege samme dag',
      },
      {
        src: '/images/klinikk/konsultasjonsrom.webp',
        alt: 'Rent nordisk konsultasjonsrom med lyst trebord og dagslys',
        caption: 'Tannpleie & forebygging',
      },
      {
        src: '/images/klinikk/venterom-skandinavisk.webp',
        alt: 'Rolig skandinavisk venterom med eik, planter og myke stoler',
        caption: 'Estetisk tannpleie & kroner',
      },
    ],
    defaultAccent: '#1d4ed8',
    defaultAccentSoft: '#dbeafe',
    darkHero: false,
    demoEmail: 'post@fjordbyen-tann-demo.no',
    demoPhone: '+47 33 00 41 00',
    openingHours: 'Man–fre 08:00–16:30 · Akutt på dagen',
    bookingSystem: 'Opus / PasientSky',
    nextSlot: {
      label: 'Neste ledige time',
      title: 'Årlig undersøkelse + 2 røntgen og rens',
      time: 'I morgen kl. 10:30',
      detail: 'Tydelig prisoverslag før eventuell behandling',
    },
    stats: [
      { label: 'Behandlingsrom', value: '4' },
      { label: 'Akuttimer', value: 'Hver dag' },
      { label: 'Prisoverslag', value: 'Alltid skriftlig' },
    ],
    services: [
      {
        name: 'Undersøkelse & røntgen',
        duration: '40 min',
        price: '1 190 kr',
        summary:
          'Grundig gjennomgang av tenner og tannkjøtt, to digitale røntgenbilder, lett rens og individuell oppfølgingsplan.',
        bookingNote: 'Anbefales én gang i året',
        image: '/images/klinikk/tannlege-kontor.webp',
        imageAlt: 'Lyst tannlegekontor klart for undersøkelse',
      },
      {
        name: 'Akutt tannlege',
        duration: '30–45 min',
        price: 'Fra 990 kr',
        summary:
          'Vi holder av daglige akuttimer for tannpine, knekt tann eller mistet fylling slik at du får rask lindring.',
        bookingNote: 'Ring tidlig eller bestill akutt på nett',
        image: '/images/klinikk/klinikk-korridor.webp',
        imageAlt: 'Moderne klinikk-korridor i nordisk stil',
      },
      {
        name: 'Tannpleie & puss',
        duration: '45 min',
        price: '1 050 kr',
        summary:
          'Skånsom fjerning av tannstein og misfarging med Airflow, samt konkrete råd for friskere tannkjøtt.',
        bookingNote: 'Skånsom behandling også for sensitive tenner',
        image: '/images/klinikk/konsultasjonsrom.webp',
        imageAlt: 'Rolig konsultasjonsrom i klinikken',
      },
      {
        name: 'Estetisk & protetikk',
        duration: 'Konsultasjon',
        price: 'Etter overslag',
        summary:
          'Porselenskroner, fasetter, tannbleking og usynlig regulering planlagt med digital 3D-skanning.',
        bookingNote: 'Uforpliktende samtale og skriftlig plan',
        image: '/images/klinikk/venterom-skandinavisk.webp',
        imageAlt: 'Rolig skandinavisk venterom med treverk og planter',
      },
    ],
    prices: [
      { treatment: 'Komplett undersøkelse (inkl. 2 røntgen & rens)', price: '1 190 kr', note: 'Nye og faste pasienter' },
      { treatment: 'Akutt undersøkelse og smertelindring', price: 'Fra 990 kr', note: 'Inkl. vurdering og røntgen' },
      { treatment: 'Tannfarget fylling (1–3 flater)', price: '1 290–2 150 kr', note: 'Avhenger av størrelse' },
      { treatment: 'Tannpleie med Airflow og rens', price: '1 050 kr', note: '45 minutter' },
      { treatment: 'Helkeramisk krone', price: 'Fra 6 900 kr', note: 'Skriftlig kostnadsoverslag' },
    ],
    updates: [
      {
        title: 'Slik hjelper vi pasienter som kjenner på tannlegeskrekk',
        category: 'Pasientinfo',
        date: '12. nov',
        excerpt: 'Vi setter av ekstra tid til første samtale, forklarer hvert steg rolig og avtaler tydelige stoppsignaler.',
      },
      {
        title: 'Hva gjør du hvis en fylling løsner eller en tann knekker?',
        category: 'Akutt',
        date: '4. nov',
        excerpt: 'Se våre enkle råd før du kommer inn på akutt time – og hvordan du sikrer time samme dag.',
      },
    ],
    faqs: [
      {
        q: 'Får jeg prisoverslag før større behandling?',
        a: 'Ja, ved all behandling over 2 500 kr gir vi alltid et skriftlig og oversiktlig kostnadsoverslag før vi starter.',
      },
      {
        q: 'Kan jeg få akutt time samme dag?',
        a: 'Vi setter av faste akuttimer hver ukedag. Bestill direkte i nettbookingen eller ring resepsjonen fra kl. 08:00.',
      },
    ],
  },
  {
    slug: 'fysio-kiropraktor',
    templateName: 'Fysioterapi & Kiropraktikk',
    shortLabel: 'Fysio & Kiropraktor',
    bestFor: 'Fysioterapeuter, kiropraktorer, naprapater, osteopater og idrettsklinikker',
    summary:
      'Mørk, skarpskåren prestasjons- og rehabiliteringsprofil med 0px hjørner, interaktiv «Hvor har du vondt?»-velger, behandlingsforløp og rask timebestilling.',
    highlights: [
      'Interaktiv «Hvor har du vondt?»-velger (Rygg, Nakke, Skulder, Kne/Idrett)',
      'Tydelig 3-stegs behandlingsforløp fra undersøkelse til aktiv opptrening',
      'Klargjort for Physica, PasientSky og forsikringspasienter',
    ],
    clinicName: 'Aktiv Kropp Fysio & Kiropraktikk',
    clinicShort: 'AKF',
    demoLabel: 'Demoklinikk',
    location: 'Idrettsveien 8, Sentrum',
    tagline: 'PRESIS UNDERSØKELSE · AKTIV REHABILITERING · VARIG BEDRING',
    heroTitle: 'TILBAKE I BEVEGELSE UTEN UNØDVENDIG VENTETID',
    heroSubtitle:
      'Tverrfaglig miljø innen fysioterapi, kiropraktikk og opptrening. Vi kombinerer manuell behandling med konkrete øvelser tilpasset din hverdag, jobb eller idrett.',
    heroImage: '/images/klinikk/fysio-treningsrom.webp',
    heroAlt: 'Moderne norsk fysioterapi- og treningsrom med behandlingsbenk, ribbevegg og dagslys',
    galleryImages: [
      {
        src: '/images/klinikk/fysio-treningsrom.webp',
        alt: 'Trenings- og rehabiliteringsrom med benk og dagslys',
        caption: 'Egen rehab- og treningssal',
      },
      {
        src: '/images/klinikk/konsultasjonsrom.webp',
        alt: 'Rent konsultasjonsrom for undersøkelse',
        caption: 'Grundig førstegangsvurdering',
      },
      {
        src: '/images/klinikk/venterom-skandinavisk.webp',
        alt: 'Rolig venterom i klinikken',
        caption: 'Kort ventetid · Ofte time på dagen',
      },
    ],
    defaultAccent: '#0f766e',
    defaultAccentSoft: '#99f6e4',
    darkHero: true,
    demoEmail: 'time@aktivkropp-demo.no',
    demoPhone: '+47 33 00 42 00',
    openingHours: 'Man–fre 07:30–18:00 · Kveldstimer tir/tor',
    bookingSystem: 'Physica / PasientSky',
    nextSlot: {
      label: 'AKUTT & FØRSTEGANGSTIME',
      title: 'Ledig fysioterapi- og kiropraktortime i dag',
      time: 'I dag kl. 14:15 og 16:00',
      detail: 'Ingen henvisning nødvendig · Direkteoppgjør forsikring',
    },
    stats: [
      { label: 'Behandlere', value: '6' },
      { label: 'Rehab-areal', value: '140 m²' },
      { label: 'Ventetid', value: '1–2 dager' },
    ],
    services: [
      {
        name: 'Rygg & korsrygg',
        duration: '45 min førstegang',
        price: '890 kr',
        summary:
          'Kartlegging av akutte kink, prolapsplager eller langvarig stivhet i korsrygg. Kombinasjon av leddmobilisering, bløtvevsbehandling og målrettet styrke.',
        bookingNote: 'Ofte time innen 24 timer ved akutt ryggvondt',
      },
      {
        name: 'Nakke & hodepine',
        duration: '45 min førstegang',
        price: '890 kr',
        summary:
          'Behandling av kontornakke, spenningshodepine og kjevespenninger med konkrete tiltak for arbeidsstilling og belastningsstyring.',
        bookingNote: 'Tverrfaglig vurdering av fysio og kiropraktor',
      },
      {
        name: 'Skulder & arm',
        duration: '45 min førstegang',
        price: '890 kr',
        summary:
          'Grundig funksjonstest ved senebetennelse, musearm eller smerter ved løft. Gradvis opptreningsplan som tåler både jobb og trening.',
        bookingNote: 'Eget øvelsesprogram på mobil etter timen',
      },
      {
        name: 'Kne & idrettsskader',
        duration: '50 min førstegang',
        price: '950 kr',
        summary:
          'Opptrening etter løpeskader, menisk, korsbånd og overtråkk i vår egen treningssal – fra tidlig fase tilbake til full belastning.',
        bookingNote: 'Samarbeider med lokale idrettslag og mosjonister',
      },
    ],
    prices: [
      { treatment: 'Førstegangskonsultasjon (45 min)', price: '890 kr', note: 'Undersøkelse, behandling og plan' },
      { treatment: 'Oppfølgingsbehandling (30 min)', price: '690 kr', note: 'Manuell behandling / opptrening' },
      { treatment: 'Utvidet idretts- og løpsanalyse (60 min)', price: '1 190 kr', note: 'Inkl. øvelsesprogram' },
      { treatment: 'Behandlingsforsikring', price: 'Direkteoppgjør', note: 'Ta med saksnummer fra forsikringen' },
    ],
    updates: [
      {
        title: 'Slik skiller du mellom akutt ryggkink og plager som bør utredes raskt',
        category: 'Rygg & Nakke',
        date: '14. nov',
        excerpt: 'Bevegelse er ofte beste medisin – her er tre enkle tegn på når du bør bestille en rask sjekk.',
      },
      {
        title: 'Trygg tilbakegang til løping etter knesmerter',
        category: 'Rehab',
        date: '6. nov',
        excerpt: 'En stegvis belastningsplan hindrer tilbakefall og bygger opp senevevet på riktig måte.',
      },
    ],
    faqs: [
      {
        q: 'Trenger jeg henvisning fra fastlege?',
        a: 'Nei, du trenger ikke henvisning for å bestille time hos fysioterapeut eller kiropraktor hos oss.',
      },
      {
        q: 'Kan jeg bruke helseforsikring gjennom jobb?',
        a: 'Ja, de fleste helseforsikringer dekker behandling. Ta med godkjenningsnummer til første time.',
      },
    ],
  },
  {
    slug: 'privatklinikk',
    templateName: 'Privatklinikk & Allmennlege',
    shortLabel: 'Privatklinikk',
    bestFor: 'Privatklinikker, allmennleger, hudklinikker, vaksinasjon og bedriftshelse',
    summary:
      'Varm sand og hvit editorial-profil med myke avrundede kort, 2-bilders «Trygge rammer»-galleri, interaktiv avdelingsvelger og tydelig FAQ.',
    highlights: [
      'Rolig, tillitsskapende estetikk i varm sand (#f3efe9) og myke former',
      'Interaktiv avdelingsvelger: Allmennlege, Hud & Vaksine, Bedriftshelse, Blodprøver',
      'Tydelig visning av kort ventetid, åpningstider og personvern',
    ],
    clinicName: 'Nordisk Helse & Privatklinikk',
    clinicShort: 'NHP',
    demoLabel: 'Demoklinikk',
    location: 'Parkveien 22, Sentrum',
    tagline: 'Tid til deg, kort ventetid og helhetlig medisinsk oppfølging',
    heroTitle: 'Privat legetime og helsesjekk – når det passer deg',
    heroSubtitle:
      'Hos Nordisk Helse & Privatklinikk møter du erfarne allmennleger og sykepleiere i rolige omgivelser. Vi tilbyr time på kort varsel, utvidede blodprøver, reisevaksine og bedriftshelse.',
    heroImage: '/images/klinikk/privatklinikk-resepsjon.webp',
    heroAlt: 'Stilren resepsjon i nordisk privatklinikk med varm sandstein og lyst treverk',
    galleryImages: [
      {
        src: '/images/klinikk/venterom-skandinavisk.webp',
        alt: 'Rolig skandinavisk venterom med varme trematerialer og planter',
        caption: 'Diskret og rolig venterom med naturlig dagslys',
      },
      {
        src: '/images/klinikk/konsultasjonsrom.webp',
        alt: 'Rent konsultasjonsrom med lyst trebord og dagslys',
        caption: 'God tid til samtale og grundig vurdering',
      },
    ],
    defaultAccent: '#1e3a8a',
    defaultAccentSoft: '#dbeafe',
    darkHero: false,
    demoEmail: 'resepsjon@nordiskhelse-demo.no',
    demoPhone: '+47 33 00 43 00',
    openingHours: 'Man–fre 08:00–17:00 · Lør 09:00–14:00',
    bookingSystem: 'PasientSky / HelseRespons',
    nextSlot: {
      label: 'Kort ventetid',
      title: 'Ledige legetimer og blodprøver denne uken',
      time: 'Neste ledige: I morgen kl. 09:00',
      detail: '30 minutter satt av til hver konsultasjon',
    },
    stats: [
      { label: 'Tid per time', value: '30 min' },
      { label: 'Blodprøvesvar', value: '2–4 dager' },
      { label: 'Lørdagsåpent', value: '09–14' },
    ],
    services: [
      {
        name: 'Allmennlege',
        duration: '30 min konsultasjon',
        price: '990 kr',
        summary:
          'Rask time for akutte eller langvarige helseplager, resepter, henvisninger og attester – med god tid til å lytte.',
        bookingNote: 'Tilgjengelig både fysisk og via video',
      },
      {
        name: 'Hud & Vaksine',
        duration: '20–30 min',
        price: 'Fra 590 kr',
        summary:
          'Føflekksjekk, vurdering av utslett samt reisevaksiner og sesongvaksinasjon med personlig veiledning før avreise.',
        bookingNote: 'Ta med tidligere vaksinasjonsoversikt',
      },
      {
        name: 'Bedriftshelse',
        duration: 'Avtale',
        price: 'Etter avtale',
        summary:
          'Forebyggende helsesjekker, arbeidsmiljøkartlegging og rask oppfølging for små og mellomstore bedrifter i regionen.',
        bookingNote: 'Skreddersydd avtale uten unødvendig administrasjon',
      },
      {
        name: 'Blodprøver & Helsesjekk',
        duration: '20 min + svar',
        price: 'Fra 1 290 kr',
        summary:
          'Bred helsesjekk inkludert vitaminer, jernstatus, stoffskifte og kolesterol med skriftlig legegjennomgang av alle svar.',
        bookingNote: 'Møt gjerne fastende ved utvidet helsesjekk',
      },
    ],
    prices: [
      { treatment: 'Allmennlege konsultasjon (30 min)', price: '990 kr', note: 'Inkl. resept og henvisning ved behov' },
      { treatment: 'Utvidet helsesjekk med blodprøver', price: '1 890 kr', note: 'Inkl. skriftlig legevurdering' },
      { treatment: 'Reisevaksinasjon (konsultasjon)', price: '490 kr', note: '+ kostnad for valgte vaksiner' },
      { treatment: 'Føflekksjekk (inntil 3 føflekker)', price: '890 kr', note: 'Vurdering med dermatoskop' },
    ],
    updates: [
      {
        title: 'Hva inngår i en årlig helsesjekk?',
        category: 'Forebygging',
        date: '10. nov',
        excerpt: 'En strukturert gjennomgang av blodtrykk, blodprøver og livsstil gir et godt utgangspunkt for videre oppfølging.',
      },
      {
        title: 'Planlegger du vinterreise? Sjekk vaksiner i god tid',
        category: 'Vaksine',
        date: '2. nov',
        excerpt: 'Enkelte reisevaksiner bør tas 3–4 uker før avreise for best mulig beskyttelse.',
      },
    ],
    faqs: [
      {
        q: 'Må jeg bytte fastlege for å bruke privatklinikken?',
        a: 'Nei, du beholder fastlegen din akkurat som før. Vi kan sende epikrise til fastlegen hvis du ønsker det.',
      },
      {
        q: 'Hvordan mottar jeg prøvesvar på en trygg måte?',
        a: 'Alle prøvesvar og meldinger deles kryptert i pasientportalen – aldri via usikret vanlig e-post.',
      },
      {
        q: 'Hvor raskt kan jeg få time?',
        a: 'Som regel har vi ledige timer samme dag eller neste virkedag, samt på lørdager mellom 09:00 og 14:00.',
      },
      {
        q: 'Hva skjer hvis jeg må avbestille?',
        a: 'Du kan enkelt flytte eller avbestille timen kostnadsfritt inntil 24 timer før avtalt oppmøte.',
      },
    ],
  },
  {
    slug: 'optiker-lokalklinikk',
    templateName: 'Optiker & Lokalklinikk (Bento)',
    shortLabel: 'Optiker / Lokalklinikk',
    bestFor: 'Optikere, fotterapeuter, hørselsklinikker og kompakte lokalklinikker',
    summary:
      'Varm kremhvit Bento-mosaikk med tydelige fargeblokker for ledige timer og drop-in, 3-bilders klinikk-kollasj, åpningstider, priser og direkte kontakt.',
    highlights: [
      'Bento-kort med tydelige fargeblokker («Ledig time denne uken» + «Akutt / Drop-in»)',
      '3-bilders klinikk-kollasj som viser lokaler, utvalg og fagmiljø',
      'Kompakt én-sides struktur der pasienter finner pris, åpningstid og booking på 5 sekunder',
    ],
    clinicName: 'Sentrum Syn & Lokalklinikk',
    clinicShort: 'SSL',
    demoLabel: 'Demoklinikk',
    location: 'Torggata 6, Sentrum',
    tagline: 'Grundig synsundersøkelse, personlig brilleveiledning og rask lokal oppfølging',
    heroTitle: 'Klart syn og personlig oppfølging midt i sentrum',
    heroSubtitle:
      'Vi kombinerer grundige synsundersøkelser med et nøye utvalgt sortiment av skandinaviske brilleinnfatninger og kontaktlinser – uten stress og med god tid til hver kunde.',
    heroImage: '/images/klinikk/optiker-butikk.webp',
    heroAlt: 'Moderne skandinavisk optikerbutikk med briller på lyse trehyller',
    galleryImages: [
      {
        src: '/images/klinikk/optiker-butikk.webp',
        alt: 'Skandinavisk optikerbutikk med brilleinnfatninger på eikehyller',
        caption: 'Håndplukkede innfatninger',
      },
      {
        src: '/images/klinikk/konsultasjonsrom.webp',
        alt: 'Rent undersøkelses- og konsultasjonsrom i dagslys',
        caption: 'Grundig synsundersøkelse',
      },
      {
        src: '/images/klinikk/venterom-skandinavisk.webp',
        alt: 'Rolig venterom med skandinavisk interiør',
        caption: 'Sentral beliggenhet i 1. etasje',
      },
    ],
    defaultAccent: '#15803d',
    defaultAccentSoft: '#dcfce7',
    darkHero: false,
    demoEmail: 'hei@sentrumsyn-demo.no',
    demoPhone: '+47 33 00 44 00',
    openingHours: 'Man–fre 09:00–17:00 · Lør 10:00–15:00',
    bookingSystem: 'Online booking / Telefon',
    nextSlot: {
      label: 'Ledig time denne uken',
      title: 'Synsundersøkelse med netthinnefoto',
      time: 'Onsdag kl. 11:00 og torsdag kl. 13:30',
      detail: 'Gratis brillejustering på drop-in hele uken',
    },
    stats: [
      { label: 'Undersøkelse', value: '45 min' },
      { label: 'Drop-in justering', value: 'Hver dag' },
      { label: 'Trinnfri adkomst', value: '1. etasje' },
    ],
    services: [
      {
        name: 'Utvidet synsundersøkelse',
        duration: '45 min',
        price: '790 kr',
        summary:
          'Full styrkemåling, trykkmåling og digitalt netthinnebilde som gir et komplett bilde av øyehelsen din.',
        bookingNote: 'Anbefales annethvert år for voksne',
      },
      {
        name: 'Kontaktlinsekontroll',
        duration: '30 min',
        price: '590 kr',
        summary:
          'Tilpasning av dagslinser, månedslinser eller progressive linser med fokus på komfort gjennom hele arbeidsdagen.',
        bookingNote: 'Inkluderer prøvelinser ved oppstart',
      },
      {
        name: 'Barn & skjermbriller',
        duration: '35 min',
        price: '650 kr',
        summary:
          'Skånsom synssjekk for skolebarn samt ergonomisk tilpasning av databriller for deg som jobber mye foran skjerm.',
        bookingNote: 'Vi lager arbeidsgiverattest for databriller',
      },
      {
        name: 'Akutt øyesjekk / Drop-in',
        duration: '20 min',
        price: '490 kr',
        summary:
          'Rask vurdering ved plutselig rødt øye, tørrhet, fremmedlegeme eller brilleuhell – kom innom eller ring.',
        bookingNote: 'Henviser videre til øyelege ved behov',
      },
    ],
    prices: [
      { treatment: 'Utvidet synsundersøkelse (45 min)', price: '790 kr', note: 'Inkl. netthinnebilde og trykkmåling' },
      { treatment: 'Kontaktlinsekontroll', price: '590 kr', note: 'Årlig kontroll og veiledning' },
      { treatment: 'Databrille / synsattest til arbeidsgiver', price: '650 kr', note: 'Klar til refusjon fra jobb' },
      { treatment: 'Justering og rens av briller', price: '0 kr', note: 'Drop-in i åpningstiden' },
    ],
    updates: [
      {
        title: 'Fem tegn på at øynene dine trenger en skjermpause – eller ny styrke',
        category: 'Øyehelse',
        date: '11. nov',
        excerpt: 'Hodepine på ettermiddagen og trette øyne skyldes ofte små brytningsfeil som er enkle å korrigere.',
      },
    ],
    faqs: [
      {
        q: 'Kan arbeidsgiver dekke databriller?',
        a: 'Ja, dersom du jobber mye foran skjerm og har behov for egen styrke til skjermavstand, skriver vi ut nødvendig dokumentasjon.',
      },
      {
        q: 'Må jeg bestille time for å justere brillene mine?',
        a: 'Nei, for justering, skruestramming og ultralydrens er det bare å stikke innom på drop-in.',
      },
    ],
  },
];

export function getClinicTemplateBySlug(slug: string): ClinicTemplateDemo | undefined {
  return CLINIC_TEMPLATES.find((t) => t.slug === slug);
}
