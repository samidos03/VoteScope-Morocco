import { useMemo, useState, type ReactNode } from "react";
import votescopeLogo from "./assets/brand/votescope-logo.png";
import votescopeEmblem from "./assets/brand/votescope-emblem.png";
import electionsBackground from "./assets/brand/elections-background.jpg";
import azizAkhannouch from "./assets/figures/aziz-akhannouch.jpg";
import drissLachgar from "./assets/figures/driss-lachgar.jpg";
import mohammedVI from "./assets/figures/mohammed-vi.jpg";
import nizarBaraka from "./assets/figures/nizar-baraka.jpg";
import rachidTalbiAlami from "./assets/figures/rachid-talbi-alami.jpg";
import istiqlalLogo from "./assets/parties/istiqlal.png";
import pamLogo from "./assets/parties/pam.png";
import pjdLogo from "./assets/parties/pjd.jpg";
import rniLogo from "./assets/parties/rni.png";
import usfpLogo from "./assets/parties/usfp.png";
import boujemaa from "./assets/media/boujemaa.png";
import boujemaaVideo from "./assets/media/boujemaa-video.mp4";
import boujemaaPoster from "./assets/media/boujemaa-poster.jpg";
import figTerritoire from "./assets/analyses/territoire.png";
import figUrbainRural from "./assets/analyses/urbain-rural.png";
import figPartisRegions from "./assets/analyses/partis-regions.png";
import figCartesBastions from "./assets/analyses/cartes-bastions.png";
import figHistorique from "./assets/analyses/historique.png";
import { allParties, constituencies, unemployment, electorate2026 } from "./data";

type IconName =
  | "activity"
  | "arrow"
  | "bars"
  | "book"
  | "building"
  | "calendar"
  | "chart"
  | "chevron"
  | "clock"
  | "database"
  | "eye"
  | "flag"
  | "globe"
  | "grid"
  | "info"
  | "map"
  | "menu"
  | "minus"
  | "parties"
  | "play"
  | "plus"
  | "search"
  | "seats"
  | "trend"
  | "x";

function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    activity: <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    bars: <path d="M5 19V9m7 10V5m7 14v-7" />,
    book: (
      <>
        <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H11v17H7.5A3.5 3.5 0 0 0 4 22Z" />
        <path d="M20 5.5A3.5 3.5 0 0 0 16.5 2H13v17h3.5A3.5 3.5 0 0 1 20 22Z" />
      </>
    ),
    building: (
      <>
        <path d="M4 21h16M6 21V8l6-4 6 4v13" />
        <path d="M9 10h1m4 0h1m-6 4h1m4 0h1m-6 4h6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5m0 14h17" />
        <path d="m7 15 4-4 3 2 5-6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    flag: <path d="M5 21V4m0 1h12l-2 4 2 4H5" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5m0-8v.1" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15m6-12v15" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    minus: <path d="M5 12h14" />,
    parties: (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2.5 20a5.5 5.5 0 0 1 11 0M13 16a4.5 4.5 0 0 1 8 2.8" />
      </>
    ),
    play: <path d="m8 5 11 7-11 7Z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    seats: (
      <>
        <path d="M6 13h12v8H6zM8 13V6a4 4 0 0 1 8 0v7M3 21h18" />
      </>
    ),
    trend: <path d="m4 17 5-5 4 3 7-8m-5 0h5v5" />,
    x: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function LogoMark() {
  return (
    <img
      src={votescopeEmblem}
      alt="VoteScope logo"
      className="size-12 shrink-0 object-contain"
    />
  );
}

function MoroccoFlag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex h-6 w-9 items-center justify-center overflow-hidden rounded-[4px] bg-[#C1272D] shadow-sm ${className}`}
      aria-label="Drapeau du Maroc"
      role="img"
    >
      <svg viewBox="0 0 30 20" className="size-4">
        <path
          d="m15 4 2.4 7.4-6.3-4.6h7.8l-6.3 4.6L15 4Z"
          fill="none"
          stroke="#006233"
          strokeWidth="1.1"
        />
      </svg>
    </span>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-[#E4E9EF] bg-white ${className}`}>
      {children}
    </section>
  );
}

const navigation = [
  ["Overview", "grid"],
  ["Electoral Results", "bars"],
  ["Political Parties", "parties"],
  ["Regional Analysis", "map"],
  ["Election Comparison", "chart"],
  ["National Indicators", "activity"],
  ["2031 Perspectives", "trend"],
] as const;

// Official seat totals (local + regional/national lists), House of Representatives, 395 seats.
// Sources: elections.ma (Ministry of the Interior), Association Tafra.
const partyData: Record<number, { name: string; seats: number; color: string }[]> = {
  2016: [
    { name: "PJD · Justice & Development", seats: 125, color: "#14243A" },
    { name: "PAM · Authenticity & Modernity", seats: 102, color: "#C1272D" },
    { name: "PI · Istiqlal", seats: 46, color: "#006233" },
    { name: "RNI · National Rally", seats: 37, color: "#537092" },
    { name: "MP · Popular Movement", seats: 27, color: "#93A2B4" },
    { name: "Other parties", seats: 58, color: "#C9D1DA" },
  ],
  2021: [
    { name: "RNI · National Rally", seats: 102, color: "#14243A" },
    { name: "PAM · Authenticity & Modernity", seats: 87, color: "#C1272D" },
    { name: "PI · Istiqlal", seats: 81, color: "#006233" },
    { name: "USFP · Socialist Union", seats: 34, color: "#537092" },
    { name: "MP · Popular Movement", seats: 28, color: "#93A2B4" },
    { name: "Other parties", seats: 63, color: "#C9D1DA" },
  ],
  2026: [
    { name: "PAM · Authenticity & Modernity", seats: 97, color: "#C1272D" },
    { name: "RNI · National Rally", seats: 66, color: "#14243A" },
    { name: "PI · Istiqlal", seats: 65, color: "#006233" },
    { name: "PJD · Justice & Development", seats: 54, color: "#537092" },
    { name: "MP · Popular Movement", seats: 29, color: "#93A2B4" },
    { name: "Other parties", seats: 84, color: "#C9D1DA" },
  ],
};

// National turnout (% of registered voters).
const participation: Record<number, number> = { 2016: 42.3, 2021: 50.4, 2026: 38.1 };
const registeredVoters: Record<number, string> = {
  2016: "15.7 M registered",
  2021: "17.5 M registered",
  2026: "15.8 M registered",
};

type RegionYear = {
  turnout: number;
  seats: number;
  lead: string;
  leadSeats: number;
  top: [string, number][];
};

// Turnout by region (2021 and 2026: official regional figures; 2016: mean of the region's constituencies)
// and local seats won in each region (Tafra / elections.ma).
const regionResults: Record<string, Record<number, RegionYear>> = {"tanger": {"2016": {"turnout": 46.5, "seats": 29, "lead": "PAM", "leadSeats": 8, "top": [["PAM", 8], ["PJD", 7], ["MP", 3], ["PI", 3]]}, "2021": {"turnout": 47.6, "seats": 37, "lead": "PAM = PI = RNI", "leadSeats": 8, "top": [["PI", 8], ["PAM", 8], ["RNI", 8], ["USFP", 5]]}, "2026": {"turnout": 34.5, "seats": 37, "lead": "PAM", "leadSeats": 9, "top": [["PAM", 9], ["RNI", 7], ["PI", 6], ["MP", 5]]}}, "oriental": {"2016": {"turnout": 40.9, "seats": 23, "lead": "PAM", "leadSeats": 8, "top": [["PAM", 8], ["PI", 5], ["PJD", 5], ["MP", 2]]}, "2021": {"turnout": 46.8, "seats": 30, "lead": "PAM", "leadSeats": 9, "top": [["PAM", 9], ["RNI", 8], ["PI", 7], ["USFP", 3]]}, "2026": {"turnout": 31.4, "seats": 30, "lead": "PAM", "leadSeats": 9, "top": [["PAM", 9], ["RNI", 7], ["PI", 5], ["MP", 3]]}}, "fes": {"2016": {"turnout": 46.6, "seats": 37, "lead": "PJD", "leadSeats": 13, "top": [["PJD", 13], ["PI", 6], ["PAM", 6], ["MP", 5]]}, "2021": {"turnout": 52.1, "seats": 47, "lead": "RNI", "leadSeats": 13, "top": [["RNI", 13], ["PAM", 9], ["PI", 7], ["MP", 5]]}, "2026": {"turnout": 39.2, "seats": 47, "lead": "PAM", "leadSeats": 12, "top": [["PAM", 12], ["RNI", 7], ["PI", 6], ["PJD", 6]]}}, "rabat": {"2016": {"turnout": 42.9, "seats": 39, "lead": "PJD", "leadSeats": 15, "top": [["PJD", 15], ["PAM", 9], ["UC", 4], ["RNI", 4]]}, "2021": {"turnout": 48.1, "seats": 49, "lead": "RNI", "leadSeats": 13, "top": [["RNI", 13], ["PAM", 10], ["PI", 6], ["MP", 5]]}, "2026": {"turnout": 36.5, "seats": 49, "lead": "PAM", "leadSeats": 11, "top": [["PAM", 11], ["PJD", 8], ["MP", 5], ["PI", 5]]}}, "beni": {"2016": {"turnout": 43.8, "seats": 25, "lead": "PAM", "leadSeats": 6, "top": [["PAM", 6], ["PJD", 5], ["MP", 3], ["PI", 3]]}, "2021": {"turnout": 56.8, "seats": 32, "lead": "RNI", "leadSeats": 7, "top": [["RNI", 7], ["MP", 6], ["PAM", 6], ["PI", 5]]}, "2026": {"turnout": 40.2, "seats": 32, "lead": "PAM", "leadSeats": 7, "top": [["PAM", 7], ["PI", 6], ["USFP", 5], ["MP", 3]]}}, "casablanca": {"2016": {"turnout": 38.7, "seats": 57, "lead": "PJD", "leadSeats": 22, "top": [["PJD", 22], ["PAM", 15], ["PI", 5], ["RNI", 5]]}, "2021": {"turnout": 42.2, "seats": 69, "lead": "RNI", "leadSeats": 17, "top": [["RNI", 17], ["PI", 16], ["PAM", 15], ["USFP", 5]]}, "2026": {"turnout": 34.7, "seats": 69, "lead": "PAM", "leadSeats": 15, "top": [["PAM", 15], ["PJD", 14], ["RNI", 14], ["PI", 9]]}}, "marrakech": {"2016": {"turnout": 43.8, "seats": 36, "lead": "PAM = PJD", "leadSeats": 13, "top": [["PAM", 13], ["PJD", 13], ["PI", 4], ["MP", 2]]}, "2021": {"turnout": 57.7, "seats": 46, "lead": "PAM = PI", "leadSeats": 11, "top": [["PI", 11], ["PAM", 11], ["RNI", 10], ["MP", 3]]}, "2026": {"turnout": 39.4, "seats": 46, "lead": "PAM", "leadSeats": 11, "top": [["PAM", 11], ["PI", 8], ["PJD", 8], ["RNI", 7]]}}, "draa": {"2016": {"turnout": 47.6, "seats": 17, "lead": "PAM = PJD", "leadSeats": 5, "top": [["PAM", 5], ["PJD", 5], ["RNI", 4], ["MP", 1]]}, "2021": {"turnout": 61.9, "seats": 23, "lead": "RNI", "leadSeats": 6, "top": [["RNI", 6], ["PI", 4], ["PAM", 4], ["MP", 3]]}, "2026": {"turnout": 44.9, "seats": 23, "lead": "PAM", "leadSeats": 5, "top": [["PAM", 5], ["RNI", 4], ["MP", 3], ["PI", 3]]}}, "souss": {"2016": {"turnout": 44.0, "seats": 21, "lead": "PJD", "leadSeats": 9, "top": [["PJD", 9], ["RNI", 5], ["PAM", 4], ["PI", 3]]}, "2021": {"turnout": 51.4, "seats": 28, "lead": "RNI", "leadSeats": 9, "top": [["RNI", 9], ["PI", 7], ["PAM", 7], ["PJD", 2]]}, "2026": {"turnout": 37.6, "seats": 28, "lead": "PI = RNI", "leadSeats": 7, "top": [["PI", 7], ["RNI", 7], ["PAM", 6], ["PJD", 4]]}}, "guelmim": {"2016": {"turnout": 52.5, "seats": 8, "lead": "USFP", "leadSeats": 3, "top": [["USFP", 3], ["PAM", 2], ["PI", 1], ["PJD", 1]]}, "2021": {"turnout": 63.9, "seats": 13, "lead": "PAM", "leadSeats": 5, "top": [["PAM", 5], ["RNI", 4], ["USFP", 2], ["PI", 1]]}, "2026": {"turnout": 54.2, "seats": 13, "lead": "PAM", "leadSeats": 5, "top": [["PAM", 5], ["RNI", 4], ["USFP", 2], ["PI", 1]]}}, "laayoune": {"2016": {"turnout": 64.9, "seats": 9, "lead": "PAM", "leadSeats": 4, "top": [["PAM", 4], ["PI", 3], ["PJD", 2]]}, "2021": {"turnout": 68.7, "seats": 14, "lead": "PI", "leadSeats": 6, "top": [["PI", 6], ["RNI", 4], ["PAM", 3], ["USFP", 1]]}, "2026": {"turnout": 77.5, "seats": 14, "lead": "PI", "leadSeats": 6, "top": [["PI", 6], ["PAM", 4], ["PPS", 2], ["RNI", 1]]}}, "dakhla": {"2016": {"turnout": 63.2, "seats": 4, "lead": "MP = PAM = PJD = USFP", "leadSeats": 1, "top": [["MP", 1], ["PAM", 1], ["PJD", 1], ["USFP", 1]]}, "2021": {"turnout": 59.5, "seats": 7, "lead": "PI = RNI", "leadSeats": 3, "top": [["PI", 3], ["RNI", 3], ["PPS", 1]]}, "2026": {"turnout": 61.0, "seats": 7, "lead": "PAM = PI", "leadSeats": 3, "top": [["PI", 3], ["PAM", 3], ["MP", 1]]}}};

const regions = [
  {
    id: "tanger",
    name: "Tanger-Tétouan-Al Hoceïma",
    value: 68,
    points: "127,12 168,18 177,39 149,54 112,42",
  },
  {
    id: "oriental",
    name: "L'Oriental",
    value: 47,
    points: "168,18 216,29 208,67 175,70 149,54 177,39",
  },
  { id: "fes", name: "Fès-Meknès", value: 74, points: "112,42 149,54 175,70 155,91 109,83 91,60" },
  {
    id: "rabat",
    name: "Rabat-Salé-Kénitra",
    value: 84,
    points: "91,60 109,83 105,109 72,113 63,82",
  },
  {
    id: "casablanca",
    name: "Casablanca-Settat",
    value: 92,
    points: "72,113 105,109 126,131 111,156 67,147 54,125",
  },
  {
    id: "beni",
    name: "Béni Mellal-Khénifra",
    value: 58,
    points: "109,83 155,91 164,126 126,131 105,109",
  },
  {
    id: "draa",
    name: "Drâa-Tafilalet",
    value: 40,
    points: "155,91 208,67 205,119 181,157 164,126",
  },
  {
    id: "marrakech",
    name: "Marrakech-Safi",
    value: 65,
    points: "54,125 67,147 111,156 126,131 164,126 145,171 89,184 43,160",
  },
  {
    id: "souss",
    name: "Souss-Massa",
    value: 77,
    points: "43,160 89,184 145,171 130,207 80,218 36,194",
  },
  {
    id: "guelmim",
    name: "Guelmim-Oued Noun",
    value: 51,
    points: "36,194 80,218 130,207 114,243 61,250 28,226",
  },
  {
    id: "laayoune",
    name: "Laâyoune-Sakia El Hamra",
    value: 61,
    points: "28,226 61,250 114,243 95,282 40,288 18,257",
  },
  {
    id: "dakhla",
    name: "Dakhla-Oued Ed-Dahab",
    value: 36,
    points: "40,288 95,282 76,325 44,357 28,331",
  },
];

const politicalFigures = [
  {
    name: "Mohammed VI",
    role: "King of Morocco · Head of State",
    affiliation: "Constitutional institution",
    period: "1999 — present",
    category: "Constitutional figure",
    portrait: mohammedVI,
  },
  {
    name: "Aziz Akhannouch",
    role: "Head of Government",
    affiliation: "National Rally of Independents",
    period: "2021 — present",
    category: "Government official",
    portrait: azizAkhannouch,
  },
  {
    name: "Rachid Talbi Alami",
    role: "President, House of Representatives",
    affiliation: "National Rally of Independents",
    period: "2021 — present",
    category: "Parliament",
    portrait: rachidTalbiAlami,
  },
  {
    name: "Nizar Baraka",
    role: "Secretary-General",
    affiliation: "Istiqlal Party",
    period: "2017 — present",
    category: "Party leadership",
    portrait: nizarBaraka,
  },
  {
    name: "Driss Lachgar",
    role: "First Secretary",
    affiliation: "Socialist Union of Popular Forces",
    period: "2012 — present",
    category: "Party leadership",
    portrait: drissLachgar,
  },
];

const politicalParties = [
  {
    name: "National Rally of Independents",
    abbreviation: "RNI",
    description: "A liberal political party represented in Morocco's House of Representatives.",
    logo: rniLogo,
    seats: { 2016: "37 seats", 2021: "102 seats", 2026: "66 seats" },
  },
  {
    name: "Authenticity and Modernity Party",
    abbreviation: "PAM",
    description: "A Moroccan political party founded in 2008 and represented nationally.",
    logo: pamLogo,
    seats: { 2016: "102 seats", 2021: "87 seats", 2026: "97 seats" },
  },
  {
    name: "Istiqlal Party",
    abbreviation: "PI",
    description:
      "One of Morocco's longstanding political parties, founded during the independence movement.",
    logo: istiqlalLogo,
    seats: { 2016: "46 seats", 2021: "81 seats", 2026: "65 seats" },
  },
  {
    name: "Socialist Union of Popular Forces",
    abbreviation: "USFP",
    description: "A social-democratic party active in Moroccan parliamentary politics.",
    logo: usfpLogo,
    seats: { 2016: "20 seats", 2021: "34 seats", 2026: "26 seats" },
  },
  {
    name: "Justice and Development Party",
    abbreviation: "PJD",
    description: "A Moroccan political party that has participated in multiple legislative cycles.",
    logo: pjdLogo,
    seats: { 2016: "125 seats", 2021: "13 seats", 2026: "54 seats" },
  },
];

function EditorialTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-[10px] font-bold tracking-[0.16em] text-[#C1272D] uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(1.6rem,2.5vw,2.25rem)] leading-tight font-bold tracking-[-0.035em] text-[#14243A]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-[12px] leading-6 text-[#738194]">{description}</p>
    </div>
  );
}

function MissionSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const problems = [
    {
      number: "01",
      title: "Fragmented electoral information",
      text: "Public information is often distributed across multiple formats, sources and institutions.",
    },
    {
      number: "02",
      title: "Difficult year-to-year comparison",
      text: "Comparing political representation across electoral cycles requires significant research.",
    },
    {
      number: "03",
      title: "Limited regional accessibility",
      text: "Local electoral patterns are not always presented through accessible geographic views.",
    },
  ];

  return (
    <section className="space-y-7 py-8 lg:py-12">
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <EditorialTitle
          eyebrow="The problem we address"
          title="Why Do We Need to Understand Moroccan Elections?"
          description="Electoral data becomes meaningful when it is structured, contextualized and made accessible to every citizen, researcher and institution."
        />
        <button className="inline-flex w-fit items-center gap-2 text-[10px] font-bold text-[#006233]">
          Discover Our Mission <Icon name="arrow" className="size-4" />
        </button>
      </div>

      <div className="group relative aspect-video max-h-[650px] min-h-[340px] overflow-hidden rounded-xl bg-[#08111D]">
        {videoOpen ? (
          <video
            src={boujemaaVideo}
            poster={boujemaaPoster}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 h-full w-full bg-black object-contain"
          />
        ) : (
          <>
            <img
              src={boujemaaPoster}
              alt="Boujemaa, the narrator of the electoral analysis film"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition duration-700 group-hover:scale-[1.015]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050A10]/95 via-[#07111D]/30 to-black/40" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-md border border-white/15 bg-black/30 px-3 py-2 text-[9px] font-bold tracking-[0.12em] text-white/75 uppercase backdrop-blur">
              <span className="size-1.5 rounded-full bg-[#C1272D]" />
              Boujemaa's questions
            </div>
            <button
              onClick={() => setVideoOpen(true)}
              className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-[#14243A]"
              aria-label="Play Boujemaa's video"
            >
              <Icon name="play" className="size-7" />
            </button>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 lg:p-8">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.13em] text-white/55 uppercase">
                  Introduction film
                </p>
                <p className="mt-2 max-w-xl text-lg font-semibold text-white lg:text-2xl">
                  Do legislative elections really bring change?
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-black/45 px-2.5 py-1.5 text-[10px] font-bold text-white/85 backdrop-blur">
                01:04
              </span>
            </div>
          </>
        )}
        {videoOpen && (
          <button
            onClick={() => setVideoOpen(false)}
            className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur"
            aria-label="Close the video"
          >
            <Icon name="x" className="size-4" />
          </button>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {problems.map((problem) => (
          <article key={problem.number} className="rounded-xl border border-[#E1E6EC] bg-white p-5">
            <div className="flex items-start justify-between">
              <span className="text-[10px] font-bold text-[#C1272D]">{problem.number}</span>
              <span className="h-px w-12 bg-[#E0E5EA]" />
            </div>
            <h3 className="mt-6 text-[13px] font-bold text-[#14243A]">{problem.title}</h3>
            <p className="mt-2 text-[10px] leading-5 text-[#7C8998]">{problem.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FiguresSection() {
  return (
    <section className="border-y border-[#E1E6EC] py-10 lg:py-14">
      <div className="flex items-end justify-between gap-5">
        <EditorialTitle
          eyebrow="Political directory"
          title="People Shaping Morocco's Political Landscape"
          description="A neutral overview of institutional, governmental and party leadership roles relevant to Morocco's political landscape."
        />
        <div className="hidden items-center gap-2 sm:flex">
          <button
            className="grid size-9 place-items-center rounded-lg border border-[#DDE3E9] bg-white text-[#69788A]"
            aria-label="Scroll profiles left"
            onClick={() =>
              document.getElementById("figures-track")?.scrollBy({ left: -300, behavior: "smooth" })
            }
          >
            <Icon name="chevron" className="size-4 rotate-180" />
          </button>
          <button
            className="grid size-9 place-items-center rounded-lg border border-[#DDE3E9] bg-white text-[#69788A]"
            aria-label="Scroll profiles right"
            onClick={() =>
              document.getElementById("figures-track")?.scrollBy({ left: 300, behavior: "smooth" })
            }
          >
            <Icon name="chevron" className="size-4" />
          </button>
        </div>
      </div>

      <div
        id="figures-track"
        className="editorial-scroll mt-7 flex snap-x gap-4 overflow-x-auto pb-3"
      >
        {politicalFigures.map((person) => (
          <article
            key={person.name}
            className="group min-w-[245px] max-w-[245px] snap-start overflow-hidden rounded-xl border border-[#E0E6EC] bg-white"
          >
            <div className="relative h-64 overflow-hidden bg-[#E8ECF0]">
              <img
                src={person.portrait}
                alt={`Portrait of ${person.name}`}
                className="h-full w-full object-cover object-top grayscale-[15%] transition duration-500 group-hover:scale-[1.025] group-hover:grayscale-0"
              />
              <span className="absolute left-3 top-3 rounded-md border border-white/30 bg-[#14243A]/80 px-2 py-1 text-[8px] font-bold tracking-wide text-white uppercase backdrop-blur">
                {person.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-[14px] font-bold text-[#14243A]">{person.name}</h3>
              <p className="mt-1.5 min-h-8 text-[10px] leading-4 font-medium text-[#536477]">
                {person.role}
              </p>
              <div className="mt-4 border-t border-[#EDF0F4] pt-3">
                <p className="truncate text-[9px] text-[#7E8B9A]">{person.affiliation}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[8px] font-semibold text-[#9AA5B1]">{person.period}</span>
                  <button className="inline-flex items-center gap-1 text-[9px] font-bold text-[#006233]">
                    View Profile <Icon name="arrow" className="size-3" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-2 text-[8px] text-[#9AA5B1]">
        Portrait photography sourced from Wikimedia Commons.
      </p>
    </section>
  );
}

function PartiesSection({
  partyYear,
  setPartyYear,
}: {
  partyYear: number;
  setPartyYear: (year: number) => void;
}) {
  return (
    <section className="space-y-7 py-10 lg:py-14">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <EditorialTitle
          eyebrow="Party directory"
          title="Discover Morocco's Political Parties"
          description="Explore a neutral selection of parties represented in recent legislative elections and compare verified seat totals by electoral year."
        />
        <div className="flex w-fit items-center rounded-lg border border-[#E1E6EC] bg-white p-1">
          {[2016, 2021, 2026].map((item) => (
            <button
              key={item}
              onClick={() => setPartyYear(item)}
              className={`rounded-md px-4 py-2 text-[10px] font-bold transition ${
                partyYear === item
                  ? "bg-[#14243A] text-white"
                  : "text-[#8290A0] hover:text-[#14243A]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {politicalParties.map((party) => (
          <article
            key={party.abbreviation}
            className="rounded-xl border border-[#E1E6EC] bg-white p-5"
          >
            <div className="flex items-start gap-4">
              <div className="grid size-16 shrink-0 place-items-center rounded-lg border border-[#E8ECF0] bg-white p-2">
                <img
                  src={party.logo}
                  alt={`${party.name} official logo`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="rounded bg-[#F1F4F7] px-2 py-1 text-[8px] font-bold text-[#526477]">
                  {party.abbreviation}
                </span>
                <h3 className="mt-2 text-[12px] leading-5 font-bold text-[#14243A]">
                  {party.name}
                </h3>
              </div>
            </div>
            <p className="mt-4 min-h-12 text-[10px] leading-5 text-[#7A8796]">
              {party.description}
            </p>
            <div className="mt-5 flex items-end justify-between border-t border-[#EDF0F4] pt-4">
              <div>
                <p className="text-[8px] font-bold tracking-wide text-[#9AA5B1] uppercase">
                  {partyYear} legislature
                </p>
                <p
                  className={`mt-1 text-[13px] font-bold ${
                    partyYear === 2026 ? "text-[#8A97A6]" : "text-[#14243A]"
                  }`}
                >
                  {party.seats[partyYear as keyof typeof party.seats]}
                </p>
              </div>
              <button className="grid size-8 place-items-center rounded-lg border border-[#E2E7EC] text-[#617185]">
                <Icon name="arrow" className="size-3.5" />
              </button>
            </div>
          </article>
        ))}
        <article className="flex min-h-[230px] flex-col items-center justify-center rounded-xl border border-dashed border-[#C9D1DA] bg-[#F8FAFB] p-6 text-center">
          <span className="grid size-11 place-items-center rounded-full bg-white text-[#52667D] shadow-sm">
            <Icon name="parties" />
          </span>
          <p className="mt-4 text-xs font-bold text-[#14243A]">Explore the complete directory</p>
          <p className="mt-2 max-w-[220px] text-[9px] leading-4 text-[#8491A0]">
            Browse all registered parties, electoral histories and representation data.
          </p>
          <button className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold text-[#006233]">
            View All Parties <Icon name="arrow" className="size-3.5" />
          </button>
        </article>
      </div>
      <div className="flex items-start gap-2 rounded-lg bg-[#EEF2F5] px-4 py-3 text-[9px] leading-4 text-[#6F7D8E]">
        <Icon name="info" className="mt-0.5 size-3.5 shrink-0" />
        Seat totals shown for 2016 and 2021 reflect published legislative results. No official 2026
        seat allocation is available. Party marks are displayed for identification without
        endorsement.
      </div>
    </section>
  );
}

function Sidebar({
  open,
  onClose,
  active,
  setActive,
}: {
  open: boolean;
  onClose: () => void;
  active: string;
  setActive: (item: string) => void;
}) {
  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-[#14243A]/30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-[#E4E9EF] bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[88px] items-center gap-3 border-b border-[#EDF0F4] px-6">
          <LogoMark />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-bold tracking-[-0.02em] text-[#14243A]">
              VoteScope
            </p>
            <p className="text-[10px] font-semibold tracking-[0.17em] text-[#8290A0] uppercase">
              Morocco
            </p>
          </div>
          <button
            className="ml-auto text-[#8290A0] lg:hidden"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <Icon name="x" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="px-3 text-[10px] font-bold tracking-[0.13em] text-[#A0ABB7] uppercase">
            Analytics
          </p>
          <nav className="mt-3 space-y-1" aria-label="Main navigation">
            {navigation.map(([label, icon]) => (
              <button
                key={label}
                onClick={() => {
                  setActive(label);
                  onClose();
                }}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition ${
                  active === label
                    ? "bg-[#F0F3F7] text-[#14243A]"
                    : "text-[#647386] hover:bg-[#F7F8FA] hover:text-[#14243A]"
                }`}
              >
                <Icon
                  name={icon}
                  className={`size-[18px] ${active === label ? "text-[#C1272D]" : "text-[#8B98A7]"}`}
                />
                <span>{label}</span>
                {label === "2031 Perspectives" && (
                  <span className="ml-auto rounded bg-[#E8F2ED] px-1.5 py-0.5 text-[8px] font-bold tracking-wide text-[#006233] uppercase">
                    Beta
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#EDF0F4] p-4">
          <button
            onClick={() => setActive("About the Project")}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium hover:bg-[#F7F8FA] ${active === "About the Project" ? "bg-[#F0F3F7] text-[#14243A]" : "text-[#647386]"}`}
          >
            <Icon name="info" className="size-4" /> About the Project
          </button>
          <button
            onClick={() => setActive("Data Sources")}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium hover:bg-[#F7F8FA] ${active === "Data Sources" ? "bg-[#F0F3F7] text-[#14243A]" : "text-[#647386]"}`}
          >
            <Icon name="database" className="size-4" /> Data Sources
          </button>
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#E8ECF1] bg-[#F8F9FB] p-3">
            <MoroccoFlag />
            <div>
              <p className="text-[10px] font-semibold text-[#4C5B6C]">Kingdom of Morocco</p>
              <p className="mt-0.5 text-[9px] text-[#99A4B1]">Application v1.0.0</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function KpiCard({
  icon,
  value,
  label,
  detail,
  accent,
}: {
  icon: IconName;
  value: string;
  label: string;
  detail: string;
  accent: string;
}) {
  return (
    <Card className="relative overflow-hidden p-5">
      <span className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent }} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-[#768597]">{label}</p>
          <p className="mt-3 text-[30px] font-bold tracking-[-0.04em] text-[#14243A]">{value}</p>
          <p className="mt-1 text-[10px] text-[#A0ABB7]">{detail}</p>
        </div>
        <span className="grid size-10 place-items-center rounded-lg bg-[#F3F5F8] text-[#53667C]">
          <Icon name={icon} className="size-5" />
        </span>
      </div>
    </Card>
  );
}

function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-[#EDF0F4] px-5 py-4 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-[14px] font-bold text-[#263445]">{title}</h2>
        <p className="mt-1 text-[10px] text-[#8A97A6]">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function SeatsChart({ year }: { year: number }) {
  const data = partyData[year];
  const max = Math.max(...data.map((party) => party.seats));
  return (
    <div className="space-y-5 px-5 py-6">
      {data.map((party) => (
        <div
          key={party.name}
          className="group grid grid-cols-[minmax(115px,1fr)_2fr_32px] items-center gap-3"
        >
          <p className="truncate text-[11px] font-medium text-[#526174]" title={party.name}>
            {party.name}
          </p>
          <div className="relative h-2 rounded-full bg-[#EFF2F5]">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(party.seats / max) * 100}%`, backgroundColor: party.color }}
            />
            <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 rounded-md bg-[#14243A] px-2.5 py-2 text-[9px] whitespace-nowrap text-white shadow-lg group-hover:block">
              {party.seats} seats · {((party.seats / 395) * 100).toFixed(1)}% of 395
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#14243A]" />
            </div>
          </div>
          <p className="text-right text-[11px] font-bold text-[#263445]">{party.seats}</p>
        </div>
      ))}
      <div className="flex items-center gap-2 border-t border-[#EDF0F4] pt-4 text-[9px] text-[#9AA5B1]">
        <Icon name="info" className="size-3.5" />
        Official results, House of Representatives (395 seats). Majority: 198 seats. Source:
        elections.ma, Association Tafra.
      </div>
    </div>
  );
}

function ParticipationChart({ year }: { year: number }) {
  const rate = participation[year];
  return (
    <div className="flex flex-col items-center px-5 py-6">
      <div className="relative mt-1 grid size-44 place-items-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: `conic-gradient(#006233 0 ${rate}%, #E9EDF1 ${rate}% 100%)` }}
        />
        <div className="absolute inset-[18px] rounded-full bg-white" />
        <div className="relative text-center">
          <p className="text-[30px] font-bold tracking-[-0.04em] text-[#14243A]">{rate}%</p>
          <p className="mt-0.5 text-[9px] font-semibold tracking-wide text-[#8A97A6] uppercase">
            Turnout
          </p>
          <p className="mt-1 text-[9px] text-[#A0ABB7]">{registeredVoters[year]}</p>
        </div>
      </div>
      <div className="mt-7 grid w-full grid-cols-2 gap-3">
        <div className="rounded-lg bg-[#F7F9FA] p-3">
          <span className="inline-block size-2 rounded-full bg-[#006233]" />
          <p className="mt-2 text-[10px] text-[#768597]">Participation</p>
          <p className="mt-1 text-sm font-bold text-[#263445]">{rate}%</p>
        </div>
        <div className="rounded-lg bg-[#F7F9FA] p-3">
          <span className="inline-block size-2 rounded-full bg-[#D8DEE5]" />
          <p className="mt-2 text-[10px] text-[#768597]">Abstention</p>
          <p className="mt-1 text-sm font-bold text-[#263445]">{(100 - rate).toFixed(1)}%</p>
        </div>
      </div>
    </div>
  );
}

function MoroccoMap({ year }: { year: number }) {
  const [hoveredId, setHoveredId] = useState<string>("casablanca");
  const hovered = regions.find((region) => region.id === hoveredId) ?? null;
  const data = hovered ? regionResults[hovered.id]?.[year] : undefined;
  const colorFor = (value: number) => {
    if (value >= 60) return "#14243A";
    if (value >= 47) return "#36506D";
    if (value >= 40) return "#70839A";
    return "#B7C2CD";
  };

  return (
    <div className="grid min-h-[430px] lg:grid-cols-[1.2fr_.8fr]">
      <div className="relative flex items-center justify-center border-b border-[#EDF0F4] bg-[#F8FAFB] p-6 lg:border-b-0 lg:border-r">
        <svg
          viewBox="0 0 235 370"
          className="h-[360px] w-auto max-w-full drop-shadow-[0_4px_4px_rgba(20,36,58,.08)]"
          aria-label="Map of Morocco's regions coloured by turnout"
        >
          {regions.map((region) => {
            const value = regionResults[region.id][year].turnout;
            return (
              <polygon
                key={region.id}
                points={region.points}
                fill={colorFor(value)}
                stroke={hoveredId === region.id ? "#C1272D" : "#FFFFFF"}
                strokeWidth="2"
                className="cursor-pointer transition-all duration-200 hover:brightness-110"
                onMouseEnter={() => setHoveredId(region.id)}
                onFocus={() => setHoveredId(region.id)}
                onClick={() => setHoveredId(region.id)}
                tabIndex={0}
                aria-label={`${region.name}, turnout ${value}% in ${year}`}
              />
            );
          })}
        </svg>
        <div className="absolute bottom-5 left-5 rounded-lg border border-[#E1E6EC] bg-white/95 p-3 shadow-sm backdrop-blur">
          <p className="text-[8px] font-bold tracking-wide text-[#7F8C9B] uppercase">
            Turnout {year}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[8px] text-[#9AA5B1]">&lt;40%</span>
            {["#B7C2CD", "#70839A", "#36506D", "#14243A"].map((color) => (
              <span
                key={color}
                className="size-3 rounded-[2px]"
                style={{ backgroundColor: color }}
              />
            ))}
            <span className="text-[8px] text-[#9AA5B1]">60%+</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold tracking-[0.1em] text-[#8A97A6] uppercase">
              Selected region
            </p>
            <span className="rounded-md bg-[#F1F4F7] px-2 py-1 text-[9px] font-bold text-[#53667C]">
              {year}
            </span>
          </div>
          <h3 className="mt-4 max-w-xs text-xl font-bold leading-snug tracking-[-0.02em] text-[#14243A]">
            {hovered?.name ?? "Hover over a region"}
          </h3>
          {data && (
            <>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#E7EBF0] p-4">
                  <p className="text-[9px] text-[#8A97A6]">Turnout</p>
                  <p className="mt-2 text-2xl font-bold text-[#14243A]">{data.turnout}%</p>
                </div>
                <div className="rounded-lg border border-[#E7EBF0] p-4">
                  <p className="text-[9px] text-[#8A97A6]">Seats in region</p>
                  <p className="mt-2 text-2xl font-bold text-[#14243A]">{data.seats}</p>
                </div>
              </div>
              <div className="mt-3 rounded-lg border border-[#E7EBF0] p-4">
                <p className="text-[9px] text-[#8A97A6]">Leading party</p>
                <p className="mt-1 text-base font-bold text-[#C1272D]">
                  {data.lead} · {data.leadSeats} seats
                </p>
                <div className="mt-3 space-y-2">
                  {data.top.map(([party, seats]) => (
                    <div key={party} className="grid grid-cols-[52px_1fr_24px] items-center gap-2">
                      <span className="text-[10px] font-bold text-[#526174]">{party}</span>
                      <span className="h-1.5 rounded-full bg-[#EFF2F5]">
                        <span
                          className="block h-full rounded-full bg-[#14243A]"
                          style={{ width: `${(seats / data.top[0][1]) * 100}%` }}
                        />
                      </span>
                      <span className="text-right text-[10px] font-bold text-[#263445]">{seats}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
        <div className="mt-8 rounded-lg border border-[#E4E9EF] bg-[#F8FAFB] p-4">
          <div className="flex gap-3">
            <Icon name="info" className="mt-0.5 size-4 shrink-0 text-[#006233]" />
            <p className="text-[10px] leading-4 text-[#718092]">
              Turnout 2021 and 2026: official regional figures. 2016: average of the region's
              constituencies. Seats: local seats won in the region (2021 and 2026 include regional
              lists). The map shape is schematic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Label offsets [dx, dy] where two values sit close together.
const labelOffset: Record<string, [number, number]> = {
  "RNI-0": [9, 14],
  "PI-1": [9, 15],
  "PI-2": [-30, 15],
  "PJD-2": [9, 15],
};

const evolutionSeries = [
  { party: "PAM", color: "#C1272D", seats: [102, 87, 97] },
  { party: "RNI", color: "#14243A", seats: [37, 102, 66] },
  { party: "PI", color: "#006233", seats: [46, 81, 65] },
  { party: "PJD", color: "#93A2B4", seats: [125, 13, 54] },
];

function EvolutionChart() {
  const xs = [110, 350, 590];
  const y = (seats: number) => 190 - (seats / 130) * 175;
  return (
    <div className="relative h-[290px] px-5 py-6">
      <svg
        viewBox="0 0 700 230"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
        aria-label="Seats won by PAM, RNI, PI and PJD in 2016, 2021 and 2026"
      >
        {[0, 25, 50, 75, 100, 125].map((value) => (
          <g key={value}>
            <line x1="45" y1={y(value)} x2="680" y2={y(value)} stroke="#EDF0F4" strokeWidth="1" />
            <text x="35" y={y(value) + 3} fill="#A0ABB7" fontSize="9" textAnchor="end">
              {value}
            </text>
          </g>
        ))}
        {xs.map((x) => (
          <line
            key={x}
            x1={x}
            y1="15"
            x2={x}
            y2="190"
            stroke="#EDF0F4"
            strokeDasharray="4 5"
            strokeWidth="1"
          />
        ))}
        {evolutionSeries.map((serie) => (
          <g key={serie.party}>
            <polyline
              points={serie.seats.map((v, k) => `${xs[k]},${y(v)}`).join(" ")}
              fill="none"
              stroke={serie.color}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            {serie.seats.map((v, k) => (
              <g key={k}>
                <circle
                  cx={xs[k]}
                  cy={y(v)}
                  r="4"
                  fill="white"
                  stroke={serie.color}
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x={xs[k] + (labelOffset[`${serie.party}-${k}`]?.[0] ?? 9)}
                  y={y(v) + (labelOffset[`${serie.party}-${k}`]?.[1] ?? -6)}
                  fill={serie.color}
                  fontSize="10"
                  fontWeight="700"
                >
                  {v}
                </text>
              </g>
            ))}
          </g>
        ))}
        <g fill="#8B98A7" fontSize="10" textAnchor="middle">
          <text x="110" y="215">
            2016
          </text>
          <text x="350" y="215">
            2021
          </text>
          <text x="590" y="215">
            2026
          </text>
        </g>
      </svg>
      <div className="absolute left-5 top-5 flex flex-wrap gap-4 text-[9px] font-medium text-[#667588]">
        {evolutionSeries.map(({ party, color }) => (
          <span key={party} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ backgroundColor: color }} /> {party}
          </span>
        ))}
      </div>
    </div>
  );
}

const findings = [
  {
    eyebrow: "Analysis 1 · 92 constituencies × 3 elections",
    question: "Does turnout depend on the type of territory?",
    image: figTerritoire,
    alt: "Turnout by type of territory, 2016 to 2026",
    quote: "Look: in the big cities, people vote much less!",
    answer:
      "Yes, strongly. In 2026: 29% in the big cities, 43% in the other provinces, 68% in the South. The same gap at every election.",
    stats: [
      ["29%", "Big cities"],
      ["43%", "Other provinces"],
      ["68%", "Southern provinces"],
    ],
  },
  {
    eyebrow: "Analysis 2 · 1,538 municipalities (2021)",
    question: "Do rural areas vote differently from cities?",
    image: figUrbainRural,
    alt: "Turnout in urban and rural municipalities, vote fragmentation and municipality size",
    quote: "Back home in the countryside, everybody votes!",
    answer:
      "Yes. Rural municipalities turn out about 20 points higher (71% vs 51%) and their vote is more concentrated. The largest cities only reach 29%.",
    stats: [
      ["71%", "Rural"],
      ["51%", "Urban"],
      ["29%", "Largest cities"],
    ],
  },
  {
    eyebrow: "Analysis 3 · Votes by region (2021)",
    question: "Does each party have regional strongholds?",
    image: figPartisRegions,
    alt: "Vote share of each party by region in 2021",
    quote: "Every party has its region… but it changes fast!",
    answer:
      "Yes. In 2021 the RNI led in 8 regions out of 12 (40% in Souss-Massa), the PI dominated the South (about 45% in Laâyoune and Dakhla) and the PAM came first in Marrakech-Safi and Guelmim.",
    stats: [
      ["8 / 12", "Regions led by RNI (2021)"],
      ["≈45%", "PI in the South"],
      ["40%", "RNI in Souss-Massa"],
    ],
  },
  {
    eyebrow: "Analysis 3b · 2016 → 2021 → 2026",
    question: "Do those strongholds stay in place?",
    image: figCartesBastions,
    alt: "Maps of the strongholds of PJD, PAM, RNI and PI from 2016 to 2026",
    quote: "The PJD was everywhere in 2016, and the PAM leads in 2026!",
    answer:
      "No, they move. The PJD dominated in 2016 and collapsed in 2021; in 2026 the PAM is first in seats in 9 regions out of 12. (2016 and 2021: vote share; 2026: seat share.)",
    stats: [
      ["125 → 13", "PJD seats 2016 → 2021"],
      ["9 / 12", "Regions led by PAM (2026)"],
      ["3", "Different winners"],
    ],
  },
  {
    eyebrow: "Analysis 4 · Panel 2016 → 2021 → 2026",
    question: "Does the past predict the next vote?",
    image: figHistorique,
    alt: "Correlation of turnout between elections and volatility of the leading party",
    quote: "We keep the habit of voting, not the same party!",
    answer:
      "For turnout, yes (correlation ≈ 0.8 between two elections). For the winner, no: the leading party changed in 57 constituencies out of 92 between 2021 and 2026, mostly in cities.",
    stats: [
      ["r ≈ 0.8", "Turnout correlation"],
      ["57 / 92", "Leader changed 2021 → 2026"],
      ["62%", "Volatility"],
    ],
  },
];

function FindingsSection() {
  return (
    <section className="space-y-8 border-t border-[#E1E6EC] py-10 lg:py-14">
      <EditorialTitle
        eyebrow="Key findings · 2016 — 2026"
        title="What Influences Elections in Morocco?"
        description="Four questions answered with the official results of three legislative elections and the 2021 municipal elections. Boujemaa explains each result."
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["1", "Territory", "Does turnout depend on the type of territory?"],
          ["2", "Urban or rural", "Do rural areas vote differently?"],
          ["3", "Party geography", "Does each party have strongholds?"],
          ["4", "Electoral history", "Does the past predict the next vote?"],
        ].map(([n, title, text]) => (
          <a
            key={n}
            href={`#finding-${n}`}
            className="flex gap-3 rounded-xl border border-[#E1E6EC] bg-white p-4 transition hover:border-[#C1272D]"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F8E9EA] text-[12px] font-bold text-[#C1272D]">
              {n}
            </span>
            <span>
              <span className="block text-[12px] font-bold text-[#14243A]">{title}</span>
              <span className="mt-1 block text-[10px] leading-4 text-[#7C8998]">{text}</span>
            </span>
          </a>
        ))}
      </div>

      {findings.map((finding, index) => (
        <Card
          key={finding.question}
          className="scroll-mt-28 overflow-hidden"
        >
          <div id={`finding-${index === 4 ? 4 : index === 3 ? "3b" : index + 1}`} className="scroll-mt-28" />
          <SectionHeader title={finding.question} subtitle={finding.eyebrow} />
          <div className="bg-white p-4">
            <img
              src={finding.image}
              alt={finding.alt}
              className="mx-auto block h-auto w-full max-w-[1100px]"
            />
          </div>
          <div className="grid gap-4 border-t border-[#EDF0F4] p-5 lg:grid-cols-[1fr_280px]">
            <div className={`flex items-end gap-3 ${index % 2 ? "flex-row-reverse" : ""}`}>
              <img
                src={boujemaa}
                alt="Boujemaa"
                className={`w-20 shrink-0 sm:w-24 ${index % 2 ? "-scale-x-100" : ""}`}
              />
              <div className="relative mb-6 flex-1 rounded-2xl border-[1.5px] border-[#C1272D] bg-white px-5 py-4">
                <p className="text-[9px] font-bold tracking-[0.12em] text-[#C1272D] uppercase">
                  Boujemaa explains
                </p>
                <p className="mt-1 text-[15px] font-bold text-[#14243A]">{finding.quote}</p>
                <p className="mt-1 text-[11px] leading-5 text-[#526174]">{finding.answer}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 self-center lg:grid-cols-1">
              {finding.stats.map(([value, label]) => (
                <div key={label} className="rounded-lg bg-[#F7F9FA] p-3">
                  <p className="text-lg font-bold tracking-[-0.03em] text-[#14243A]">{value}</p>
                  <p className="text-[9px] text-[#8A97A6]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ))}

      <Card className="p-6">
        <p className="text-[10px] font-bold tracking-[0.16em] text-[#C1272D] uppercase">Conclusion</p>
        <h3 className="mt-2 text-lg font-bold text-[#14243A]">What the numbers tell Boujemaa</h3>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            ["Territory comes first", "People vote little in cities, a lot in the South and in the countryside."],
            ["Turnout is a habit", "It stays stable from one election to the next in each constituency."],
            ["Party choice moves", "The winner changes often, but parties keep regional anchors."],
          ].map(([title, text], k) => (
            <li key={title} className="flex gap-3 rounded-lg bg-[#F7F9FA] p-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-[#C1272D] text-[11px] font-bold text-white">
                {k + 1}
              </span>
              <span>
                <span className="block text-[12px] font-bold text-[#14243A]">{title}</span>
                <span className="mt-1 block text-[10px] leading-4 text-[#7C8998]">{text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[10px] text-[#8A97A6]">
          Limits: no local socio-economic data; a correlation does not prove a cause.
        </p>
      </Card>
    </section>
  );
}


/* ===================================================================== */
/* Pages                                                                  */
/* ===================================================================== */

const partyColors: Record<string, string> = {
  PAM: "#C1272D",
  RNI: "#14243A",
  PI: "#006233",
  PJD: "#537092",
  MP: "#93A2B4",
  USFP: "#B5651D",
  PPS: "#6B8E9E",
  UC: "#8A6E9E",
};
const colorOf = (party: string) => partyColors[party] ?? "#C9D1DA";
const fmt = (value: number) => value.toLocaleString("en-US");

function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-xl border border-[#DDE4EA] bg-[#14243A] px-7 py-8 text-white lg:px-10">
      <img
        src={electionsBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0E1A2B] via-[#14243A]/90 to-[#14243A]/45" />
      <p className="text-[10px] font-bold tracking-[0.16em] text-white/60 uppercase">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight font-bold tracking-[-0.035em]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-[12px] leading-6 text-white/60">{description}</p>
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}

function Stat({ value, label, accent = "#14243A" }: { value: string; label: string; accent?: string }) {
  return (
    <Card className="relative overflow-hidden p-5">
      <span className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent }} />
      <p className="text-[26px] font-bold tracking-[-0.04em] text-[#14243A]">{value}</p>
      <p className="mt-1 text-[10px] text-[#8290A0]">{label}</p>
    </Card>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-2 rounded-lg border border-[#E4E9EF] bg-[#F8FAFB] p-3 text-[10px] leading-4 text-[#718092]">
      <Icon name="info" className="mt-0.5 size-3.5 shrink-0 text-[#006233]" />
      <span>{children}</span>
    </div>
  );
}

function BoujemaaSays({ quote, text }: { quote: string; text: string }) {
  return (
    <div className="flex items-end gap-3">
      <img src={boujemaa} alt="Boujemaa" className="w-16 shrink-0 sm:w-20" />
      <div className="mb-4 flex-1 rounded-2xl border-[1.5px] border-[#C1272D] bg-white px-4 py-3">
        <p className="text-[9px] font-bold tracking-[0.12em] text-[#C1272D] uppercase">
          Boujemaa explains
        </p>
        <p className="mt-1 text-[14px] font-bold text-[#14243A]">{quote}</p>
        <p className="mt-1 text-[11px] leading-5 text-[#526174]">{text}</p>
      </div>
    </div>
  );
}

function FigureCard({ title, subtitle, image, alt }: { title: string; subtitle: string; image: string; alt: string }) {
  return (
    <Card className="overflow-hidden">
      <SectionHeader title={title} subtitle={subtitle} />
      <div className="p-4">
        <img src={image} alt={alt} className="mx-auto block h-auto w-full max-w-[1100px]" />
      </div>
    </Card>
  );
}

function SeatStrip({ year }: { year: number }) {
  const parties = allParties[year];
  return (
    <div className="space-y-3">
      <div className="flex h-7 w-full overflow-hidden rounded-md">
        {parties.map((p) => (
          <div
            key={p.party}
            title={`${p.party} · ${p.seats} seats`}
            style={{ width: `${(p.seats / 395) * 100}%`, background: colorOf(p.party) }}
            className="border-r border-white/60 last:border-r-0"
          />
        ))}
      </div>
      <div className="relative h-3">
        <span className="absolute top-0 h-3 w-px bg-[#14243A]" style={{ left: `${(198 / 395) * 100}%` }} />
        <span
          className="absolute -top-0.5 ml-1.5 text-[9px] font-bold text-[#14243A]"
          style={{ left: `${(198 / 395) * 100}%` }}
        >
          Majority · 198
        </span>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] text-[#526174]">
        {parties.slice(0, 8).map((p) => (
          <span key={p.party} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: colorOf(p.party) }} />
            {p.party} {p.seats}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Electoral Results ---------------- */

function ElectoralResultsPage({ year }: { year: number }) {
  const parties = allParties[year];
  const winner = parties[0];
  const [region, setRegion] = useState("All regions");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "t26" | "margin" | "seats">("margin");
  const regionNames = useMemo(
    () => ["All regions", ...Array.from(new Set(constituencies.map((c) => c.region)))],
    [],
  );
  const rows = useMemo(() => {
    const filtered = constituencies.filter(
      (c) =>
        (region === "All regions" || c.region === region) &&
        `${c.name} ${c.province}`.toLowerCase().includes(query.toLowerCase()),
    );
    return [...filtered].sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name) : sort === "margin" ? a.margin - b.margin : b[sort] - a[sort],
    );
  }, [region, query, sort]);
  const closest = [...constituencies].sort((a, b) => a.margin - b.margin).slice(0, 5);

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow={`Electoral results · ${year}`}
        title={`${winner.party} wins the most seats with ${winner.seats} of 395`}
        description="Seats won by each party in the House of Representatives (local and regional lists), votes on the local lists and, for 2026, the result of each of the 92 local constituencies."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat value={`${winner.seats}`} label={`Seats won by ${winner.party}`} accent={colorOf(winner.party)} />
        <Stat value={`${198 - winner.seats}`} label="Seats short of an absolute majority (198)" accent="#C1272D" />
        <Stat value={`${parties.length}`} label="Parties with at least one seat" accent="#006233" />
        <Stat value={`${participation[year]}%`} label="National turnout" accent="#8B98A7" />
      </div>

      <Card>
        <SectionHeader title="Composition of the House" subtitle={`${year} · 395 seats`} />
        <div className="p-5">
          <SeatStrip year={year} />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <SectionHeader title="Full results by party" subtitle={`${year} · official results`} />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-[11px]">
            <thead className="bg-[#F7F9FA] text-[9px] tracking-wide text-[#8290A0] uppercase">
              <tr>
                <th className="px-5 py-3">Party</th>
                <th className="px-3 py-3 text-right">Local</th>
                <th className="px-3 py-3 text-right">Regional</th>
                <th className="px-3 py-3 text-right">Total seats</th>
                <th className="px-3 py-3 text-right">% of seats</th>
                <th className="px-5 py-3 text-right">Local votes</th>
              </tr>
            </thead>
            <tbody>
              {parties.map((p) => (
                <tr key={p.party} className="border-t border-[#EDF0F4]">
                  <td className="px-5 py-2.5">
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full" style={{ background: colorOf(p.party) }} />
                      <span className="font-bold text-[#14243A]">{p.party}</span>
                      <span className="text-[#8290A0]">{p.name}</span>
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{p.local ?? "—"}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{p.regional ?? "—"}</td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums text-[#14243A]">{p.seats}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{((p.seats / 395) * 100).toFixed(1)}%</td>
                  <td className="px-5 py-2.5 text-right tabular-nums">
                    {p.votes ? `${fmt(p.votes)} · ${((p.voteShare ?? 0) * 100).toFixed(1)}%` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4">
          <Note>
            2016: votes by party are not included in our data. 2021: local votes summed from the
            Tafra constituency file. 2026: official local-list totals (4,900,377 valid votes).
          </Note>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_.55fr]">
        <Card className="overflow-hidden">
          <SectionHeader
            title="Results by constituency · 2026"
            subtitle={`${rows.length} of 92 local constituencies`}
            action={
              <div className="flex flex-wrap gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search a constituency"
                  className="h-8 w-44 rounded-lg border border-[#E1E6EC] bg-[#F8F9FB] px-3 text-[10px] outline-none focus:border-[#9AA8B8]"
                />
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-8 rounded-lg border border-[#E1E6EC] bg-white px-2 text-[10px]"
                >
                  {regionNames.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="h-8 rounded-lg border border-[#E1E6EC] bg-white px-2 text-[10px]"
                >
                  <option value="margin">Closest races first</option>
                  <option value="t26">Highest turnout</option>
                  <option value="seats">Most seats</option>
                  <option value="name">Name A–Z</option>
                </select>
              </div>
            }
          />
          <div className="max-h-[520px] overflow-auto">
            <table className="w-full min-w-[720px] text-left text-[11px]">
              <thead className="sticky top-0 bg-[#F7F9FA] text-[9px] tracking-wide text-[#8290A0] uppercase">
                <tr>
                  <th className="px-5 py-3">Constituency</th>
                  <th className="px-3 py-3 text-right">Seats</th>
                  <th className="px-3 py-3 text-right">Turnout</th>
                  <th className="px-3 py-3">Elected (list order)</th>
                  <th className="px-3 py-3">Leader 2021 → 2026</th>
                  <th className="px-5 py-3 text-right">Last-seat margin</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c.name} className="border-t border-[#EDF0F4]">
                    <td className="px-5 py-2">
                      <p className="font-bold text-[#14243A]">{c.name}</p>
                      <p className="text-[9px] text-[#8A97A6]">{c.region}</p>
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">{c.seats}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{c.t26}%</td>
                    <td className="px-3 py-2 text-[10px]">{c.elected}</td>
                    <td className="px-3 py-2 text-[10px]">
                      {c.lead21} → <strong className="text-[#14243A]">{c.lead26}</strong>
                      {c.lead21 !== c.lead26 && <span className="ml-1 text-[#C1272D]">●</span>}
                    </td>
                    <td className={`px-5 py-2 text-right tabular-nums ${c.margin < 200 ? "font-bold text-[#C1272D]" : ""}`}>
                      {fmt(c.margin)} votes
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="space-y-4">
          <Card>
            <SectionHeader title="Closest races · 2026" subtitle="Smallest margin for the last seat" />
            <div className="space-y-3 p-5">
              {closest.map((c, k) => (
                <div key={c.name} className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-[#F8E9EA] text-[11px] font-bold text-[#C1272D]">
                    {k + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-bold text-[#14243A]">{c.name}</p>
                    <p className="text-[9px] text-[#8A97A6]">{c.elected}</p>
                  </div>
                  <span className="text-[12px] font-bold text-[#C1272D] tabular-nums">{c.margin}</span>
                </div>
              ))}
            </div>
          </Card>
          <BoujemaaSays
            quote="12 votes decided a seat in Fahs-Anjra!"
            text="In 2026, 10 seats were decided by fewer than 200 votes. A red dot in the table means the leading party changed since 2021: it happened in 57 constituencies out of 92."
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Political Parties ---------------- */

function PoliticalPartiesPage({
  partyYear,
  setPartyYear,
}: {
  partyYear: number;
  setPartyYear: (year: number) => void;
}) {
  const codes = Array.from(new Set([...allParties[2016], ...allParties[2021], ...allParties[2026]].map((p) => p.party)));
  const seatsOf = (code: string, year: number) => allParties[year].find((p) => p.party === code)?.seats ?? 0;
  const ordered = codes.sort((a, b) => seatsOf(b, 2026) - seatsOf(a, 2026) || seatsOf(b, 2021) - seatsOf(a, 2021));
  const nameOf = (code: string) =>
    [...allParties[2026], ...allParties[2021], ...allParties[2016]].find((p) => p.party === code)?.name ?? code;
  const regionsLed = (code: string) =>
    Object.values(regionResults).filter((r) => r[2026].lead.split(" = ").includes(code)).length;

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Political parties"
        title="18 parties have won seats since 2016"
        description="Trajectory of every party represented in the House of Representatives across the 2016, 2021 and 2026 legislative elections."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat value="PJD" label="Largest party in 2016 · 125 seats" accent="#537092" />
        <Stat value="RNI" label="Largest party in 2021 · 102 seats" accent="#14243A" />
        <Stat value="PAM" label="Largest party in 2026 · 97 seats" accent="#C1272D" />
        <Stat value="−112" label="PJD seats lost 2016 → 2021" accent="#8B98A7" />
      </div>
      <PartiesSection partyYear={partyYear} setPartyYear={setPartyYear} />
      <Card className="overflow-hidden">
        <SectionHeader title="Seat trajectory of every party" subtitle="Seats won · House of Representatives" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[11px]">
            <thead className="bg-[#F7F9FA] text-[9px] tracking-wide text-[#8290A0] uppercase">
              <tr>
                <th className="px-5 py-3">Party</th>
                <th className="px-3 py-3 text-right">2016</th>
                <th className="px-3 py-3 text-right">2021</th>
                <th className="px-3 py-3 text-right">2026</th>
                <th className="px-3 py-3 text-right">Change 2021 → 2026</th>
                <th className="px-3 py-3">Trend</th>
                <th className="px-5 py-3 text-right">Regions led 2026</th>
              </tr>
            </thead>
            <tbody>
              {ordered.map((code) => {
                const s = [2016, 2021, 2026].map((y) => seatsOf(code, y));
                const diff = s[2] - s[1];
                return (
                  <tr key={code} className="border-t border-[#EDF0F4]">
                    <td className="px-5 py-2.5">
                      <span className="flex items-center gap-2">
                        <span className="size-2 rounded-full" style={{ background: colorOf(code) }} />
                        <span className="font-bold text-[#14243A]">{code}</span>
                        <span className="text-[#8290A0]">{nameOf(code)}</span>
                      </span>
                    </td>
                    {s.map((v, k) => (
                      <td key={k} className="px-3 py-2.5 text-right tabular-nums">{v || "—"}</td>
                    ))}
                    <td className={`px-3 py-2.5 text-right font-bold tabular-nums ${diff > 0 ? "text-[#006233]" : diff < 0 ? "text-[#C1272D]" : "text-[#8290A0]"}`}>
                      {diff > 0 ? `+${diff}` : diff}
                    </td>
                    <td className="px-3 py-2.5">
                      <svg viewBox="0 0 60 20" className="h-5 w-16" aria-hidden="true">
                        <polyline
                          points={s.map((v, k) => `${5 + k * 25},${18 - (v / 125) * 16}`).join(" ")}
                          fill="none"
                          stroke={colorOf(code)}
                          strokeWidth="1.8"
                        />
                      </svg>
                    </td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{regionsLed(code) || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4">
          <Note>"Regions led" counts regions where the party won the most local seats in 2026, ties included.</Note>
        </div>
      </Card>
      <FiguresSection />
    </div>
  );
}

/* ---------------- Regional Analysis ---------------- */

function RegionalAnalysisPage({ year }: { year: number }) {
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow={`Regional analysis · ${year}`}
        title="The South votes the most, the big urban regions the least"
        description="Turnout, seats and leading party in each of the 12 regions, and the regional strongholds of the main parties from 2016 to 2026."
      />
      <Card>
        <SectionHeader title="Map of the regions" subtitle={`Turnout and leading party · ${year} · use the year selector at the top`} />
        <MoroccoMap year={year} />
      </Card>
      <Card className="overflow-hidden">
        <SectionHeader title="The 12 regions compared" subtitle="Turnout 2016 · 2021 · 2026, local seats and leading party" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[11px]">
            <thead className="bg-[#F7F9FA] text-[9px] tracking-wide text-[#8290A0] uppercase">
              <tr>
                <th className="px-5 py-3">Region</th>
                <th className="px-3 py-3 text-right">2016</th>
                <th className="px-3 py-3 text-right">2021</th>
                <th className="px-3 py-3 text-right">2026</th>
                <th className="px-3 py-3 text-right">2021 → 2026</th>
                <th className="px-3 py-3 text-right">Seats {year}</th>
                <th className="px-5 py-3">Leading party {year}</th>
              </tr>
            </thead>
            <tbody>
              {[...regions]
                .sort((a, b) => regionResults[b.id][2026].turnout - regionResults[a.id][2026].turnout)
                .map((r) => {
                  const d = regionResults[r.id];
                  const change = d[2026].turnout - d[2021].turnout;
                  return (
                    <tr key={r.id} className="border-t border-[#EDF0F4]">
                      <td className="px-5 py-2.5 font-bold text-[#14243A]">{r.name}</td>
                      {[2016, 2021, 2026].map((y) => (
                        <td key={y} className="px-3 py-2.5 text-right tabular-nums">{d[y].turnout}%</td>
                      ))}
                      <td className={`px-3 py-2.5 text-right font-bold tabular-nums ${change >= 0 ? "text-[#006233]" : "text-[#C1272D]"}`}>
                        {change >= 0 ? "+" : ""}
                        {change.toFixed(1)} pts
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{d[year].seats}</td>
                      <td className="px-5 py-2.5">
                        {d[year].lead} <span className="text-[#8A97A6]">· {d[year].leadSeats} seats</span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <div className="p-4">
          <Note>
            Turnout 2021 and 2026: official regional figures. 2016: average of the region's
            constituencies. Laâyoune-Sakia El Hamra and Dakhla-Oued Ed-Dahab are the only regions
            where turnout rose between 2021 and 2026.
          </Note>
        </div>
      </Card>
      <FigureCard
        title="Vote share of each party by region · 2021"
        subtitle="Local lists · % of valid votes in the region"
        image={figPartisRegions}
        alt="Heatmap of each party's vote share by region in 2021"
      />
      <FigureCard
        title="Strongholds of the four main parties · 2016 → 2026"
        subtitle="2016 and 2021: vote share · 2026: seat share"
        image={figCartesBastions}
        alt="Maps of PJD, PAM, RNI and PI strongholds from 2016 to 2026"
      />
      <BoujemaaSays
        quote="Every party has its region… but it changes fast!"
        text="The RNI led 8 regions in 2021; in 2026 the PAM leads 9 of them. The PI stays strong in the South at every election."
      />
    </div>
  );
}

/* ---------------- Election Comparison ---------------- */

function ElectionComparisonPage() {
  const metrics: [string, string, string, string][] = [
    ["Election date", "7 Oct 2016", "8 Sep 2021", "23 Sep 2026"],
    ["Registered voters", "15,702,592", "17,509,127", "15,801,162"],
    ["Turnout", "42.3%", "50.4%", "38.1%"],
    ["Largest party", "PJD · 125", "RNI · 102", "PAM · 97"],
    ["Second party", "PAM · 102", "PAM · 87", "RNI · 66"],
    ["Parties with seats", "12", "12", "14"],
    ["Women elected", "81 (20.5%)", "96 (24.3%)", "107 (27.1%)"],
    ["Candidates", "6,992", "—", "7,277"],
  ];
  const drops = [...constituencies].sort((a, b) => a.t26 - a.t21 - (b.t26 - b.t21)).slice(0, 6);

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Election comparison · 2016 — 2021 — 2026"
        title="Three elections, three different winners"
        description="Turnout, seats and key indicators side by side, and how each constituency changed from one election to the next."
      />
      <Card className="overflow-hidden">
        <SectionHeader title="Key indicators side by side" subtitle="National level" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[11px]">
            <thead className="bg-[#F7F9FA] text-[9px] tracking-wide text-[#8290A0] uppercase">
              <tr>
                <th className="px-5 py-3">Indicator</th>
                <th className="px-3 py-3">2016</th>
                <th className="px-3 py-3">2021</th>
                <th className="px-5 py-3">2026</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map(([label, a, b, c]) => (
                <tr key={label} className="border-t border-[#EDF0F4]">
                  <td className="px-5 py-2.5 text-[#526174]">{label}</td>
                  <td className="px-3 py-2.5 font-medium text-[#14243A]">{a}</td>
                  <td className="px-3 py-2.5 font-medium text-[#14243A]">{b}</td>
                  <td className="px-5 py-2.5 font-bold text-[#14243A]">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4">
          <Note>2021 turnout: 50.35% (most cited official figure); some sources give 50.86%. 2021 was held the same day as the municipal and regional elections.</Note>
        </div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1.55fr_.75fr]">
        <Card>
          <SectionHeader title="Seat evolution by party" subtitle="PAM, RNI, PI and PJD over three cycles" />
          <EvolutionChart />
        </Card>
        <Card>
          <SectionHeader title="National turnout" subtitle="% of registered voters" />
          <div className="flex h-[250px] items-end gap-5 px-6 pb-6 pt-8">
            {[2016, 2021, 2026].map((y) => (
              <div key={y} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-sm font-bold text-[#14243A]">{participation[y]}%</span>
                <span
                  className="w-full rounded-t-md"
                  style={{ height: `${(participation[y] / 60) * 100}%`, background: y === 2026 ? "#C1272D" : "#C9D1DA" }}
                />
                <span className="text-[10px] text-[#8A97A6]">{y}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <FigureCard
        title="Turnout by type of territory"
        subtitle="92 constituencies × 3 elections"
        image={figTerritoire}
        alt="Turnout by type of territory, 2016 to 2026"
      />
      <FigureCard
        title="Habits and volatility"
        subtitle="Turnout correlation between elections and change of leading party"
        image={figHistorique}
        alt="Turnout correlation between elections and volatility of the leading party"
      />
      <Card className="overflow-hidden">
        <SectionHeader title="Largest turnout drops 2021 → 2026" subtitle="Local constituencies" />
        <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
          {drops.map((c) => (
            <div key={c.name} className="rounded-lg border border-[#E7EBF0] p-4">
              <p className="text-[12px] font-bold text-[#14243A]">{c.name}</p>
              <p className="text-[9px] text-[#8A97A6]">{c.region}</p>
              <p className="mt-2 text-[11px] text-[#526174]">
                {c.t21}% → <strong className="text-[#14243A]">{c.t26}%</strong>
                <span className="ml-2 font-bold text-[#C1272D]">{(c.t26 - c.t21).toFixed(1)} pts</span>
              </p>
            </div>
          ))}
        </div>
      </Card>
      <BoujemaaSays
        quote="We keep the habit of voting, not the same party!"
        text="A constituency that voted a lot in 2021 still voted a lot in 2026 (correlation ≈ 0.8), but the leading party changed in 57 constituencies out of 92."
      />
    </div>
  );
}

/* ---------------- National Indicators ---------------- */

function UnemploymentChart() {
  const data = unemployment.filter((d) => d.method === "ENE");
  const x = (k: number) => 50 + k * ((640 - 50) / (data.length - 1));
  const y = (v: number) => 190 - (v / 18) * 170;
  const series: [keyof (typeof data)[number], string, string][] = [
    ["urban", "#C1272D", "Urban"],
    ["national", "#14243A", "National"],
    ["rural", "#006233", "Rural"],
  ];
  return (
    <div className="relative px-5 py-6">
      <svg viewBox="0 0 680 225" className="h-[260px] w-full" aria-label="Unemployment rate 2016-2025">
        {[0, 5, 10, 15].map((v) => (
          <g key={v}>
            <line x1="45" x2="660" y1={y(v)} y2={y(v)} stroke="#EDF0F4" />
            <text x="36" y={y(v) + 3} fontSize="9" fill="#A0ABB7" textAnchor="end">{v}%</text>
          </g>
        ))}
        {[2016, 2021].map((year) => {
          const k = data.findIndex((d) => d.year === year);
          return (
            <g key={year}>
              <line x1={x(k)} x2={x(k)} y1="15" y2="190" stroke="#C9D1DA" strokeDasharray="4 4" />
              <text x={x(k) + 4} y="22" fontSize="9" fill="#8A97A6">Election {year}</text>
            </g>
          );
        })}
        {series.map(([key, color]) => {
          const pts = data
            .map((d, k) => (typeof d[key] === "number" ? `${x(k)},${y(d[key] as number)}` : null))
            .filter(Boolean)
            .join(" ");
          return (
            <g key={String(key)}>
              <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" />
              {data.map((d, k) =>
                typeof d[key] === "number" ? (
                  <circle key={k} cx={x(k)} cy={y(d[key] as number)} r="3" fill="white" stroke={color} strokeWidth="2" />
                ) : null,
              )}
            </g>
          );
        })}
        {data.map((d, k) => (
          <text key={d.year} x={x(k)} y="212" fontSize="9" fill="#8B98A7" textAnchor="middle">{d.year}</text>
        ))}
      </svg>
      <div className="absolute left-6 top-4 flex gap-4 text-[9px] font-medium text-[#667588]">
        {series.map(([key, color, label]) => (
          <span key={String(key)} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: color }} /> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function NationalIndicatorsPage() {
  const groups = ["Gender", "Residence", "Age group"];
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="National indicators"
        title="Who are Morocco's 15.8 million registered voters?"
        description="Composition of the 2026 electoral roll, women's representation, and the unemployment context between the elections."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat value="15.8 M" label="Registered voters · 10 July 2026" accent="#14243A" />
        <Stat value="6.0 M" label="Voters in 2026 (registered × turnout)" accent="#006233" />
        <Stat value="107" label="Women elected in 2026 · 27.1%" accent="#C1272D" />
        <Stat value="7,277" label="Candidates · 1,847 lists · 27 parties" accent="#8B98A7" />
      </div>
      <Card>
        <SectionHeader title="The 2026 electoral roll" subtitle="% of registered voters · listeselectorales.ma" />
        <div className="grid gap-6 p-5 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g}>
              <p className="text-[10px] font-bold tracking-[0.1em] text-[#8A97A6] uppercase">{g}</p>
              <div className="mt-3 space-y-2.5">
                {electorate2026
                  .filter((e) => e.category === g)
                  .map((e) => (
                    <div key={e.group} className="grid grid-cols-[64px_1fr_36px] items-center gap-2">
                      <span className="text-[11px] text-[#526174]">{e.group}</span>
                      <span className="h-2 rounded-full bg-[#EFF2F5]">
                        <span
                          className="block h-full rounded-full"
                          style={{ width: `${(e.pct / 60) * 100}%`, background: g === "Age group" ? "#14243A" : "#C1272D" }}
                        />
                      </span>
                      <span className="text-right text-[11px] font-bold text-[#14243A]">{e.pct}%</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 pb-5">
          <BoujemaaSays
            quote="Young people are almost missing from the lists!"
            text="Only 4% of registered voters are aged 18 to 24, against 29% aged 60 and over."
          />
        </div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_.9fr]">
        <Card>
          <SectionHeader title="Unemployment rate 2016 – 2025" subtitle="HCP · ENE series (annual)" />
          <UnemploymentChart />
          <div className="px-5 pb-5">
            <Note>
              2026 figures (Q1 10.8%, Q2 9.5%) use the new EMO survey and are not comparable with the
              2016–2025 series. Urban/rural split for 2023 not available.
            </Note>
          </div>
        </Card>
        <Card>
          <SectionHeader title="Women elected" subtitle="House of Representatives" />
          <div className="space-y-5 p-6">
            {[
              [2016, 81],
              [2021, 96],
              [2026, 107],
            ].map(([y, n]) => (
              <div key={y}>
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#526174]">{y}</span>
                  <span className="font-bold text-[#14243A]">
                    {n} · {((n / 395) * 100).toFixed(1)}%
                  </span>
                </div>
                <span className="mt-1.5 block h-2 rounded-full bg-[#EFF2F5]">
                  <span className="block h-full rounded-full bg-[#C1272D]" style={{ width: `${(n / 395) * 100 * 2.5}%` }} />
                </span>
              </div>
            ))}
            <Note>90 seats are reserved for women on the regional lists. Women elected on local lists: 6 in 2021, 17 in 2026.</Note>
          </div>
        </Card>
      </div>
      <FigureCard
        title="Urban and rural turnout · 2021 municipal elections"
        subtitle="1,538 municipalities"
        image={figUrbainRural}
        alt="Turnout in urban and rural municipalities, vote fragmentation and municipality size"
      />
    </div>
  );
}

/* ---------------- 2031 Perspectives ---------------- */

function PerspectivesPage() {
  const trends = [
    {
      icon: "activity" as IconName,
      title: "Turnout",
      value: "50.4% → 38.1%",
      text: "Turnout fell by 12 points between 2021 and 2026. The 2021 figure was lifted by holding three elections on the same day.",
      question: "Will turnout recover without combined elections?",
    },
    {
      icon: "parties" as IconName,
      title: "Volatility",
      value: "57 / 92",
      text: "The leading party changed in 57 constituencies between 2021 and 2026, and a different party has won each of the last three elections.",
      question: "Will a fourth party come first, or will the PAM hold?",
    },
    {
      icon: "seats" as IconName,
      title: "Young voters",
      value: "4%",
      text: "18–24 year-olds are only 4% of the 2026 electoral roll. Many young adults are not registered.",
      question: "How many first-time voters will register for 2031?",
    },
    {
      icon: "bars" as IconName,
      title: "Fragmentation",
      value: "7.9 parties",
      text: "The effective number of parties on the local lists reached 7.9 in 2026, and 32% of local votes went to lists that won no seat.",
      question: "Will coalitions need more partners?",
    },
    {
      icon: "trend" as IconName,
      title: "Women in Parliament",
      value: "81 → 107",
      text: "Women's representation grew at each election, mostly through the 90 regional-list seats.",
      question: "Will more women win local seats (17 in 2026)?",
    },
    {
      icon: "map" as IconName,
      title: "City / countryside gap",
      value: "29% vs 68%",
      text: "Big cities voted at 29% in 2026 against 68% in the Southern provinces. The gap has held at every election.",
      question: "Can urban turnout catch up?",
    },
  ];
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="2031 perspectives · beta"
        title="What to watch before the next legislative election"
        description="The House of Representatives is elected for five years (Constitution, art. 62), so the next legislative election is expected in 2031. This page does not forecast results: it lists the trends from 2016–2026 that will shape it."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {trends.map((t) => (
          <Card key={t.title} className="flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-lg bg-[#F3F5F8] text-[#53667C]">
                <Icon name={t.icon} />
              </span>
              <span className="text-lg font-bold tracking-[-0.03em] text-[#14243A]">{t.value}</span>
            </div>
            <h3 className="mt-4 text-[13px] font-bold text-[#14243A]">{t.title}</h3>
            <p className="mt-2 flex-1 text-[11px] leading-5 text-[#6B7A8C]">{t.text}</p>
            <p className="mt-4 rounded-lg bg-[#F8E9EA] px-3 py-2 text-[10px] font-semibold text-[#C1272D]">
              {t.question}
            </p>
          </Card>
        ))}
      </div>
      <Card className="p-6">
        <h3 className="text-sm font-bold text-[#14243A]">Why no seat projection?</h3>
        <p className="mt-2 max-w-3xl text-[11px] leading-5 text-[#6B7A8C]">
          With only three elections and a different winner each time, the data cannot support a
          reliable forecast of 2031 seats. Our models explain turnout well (R² ≈ 0.62 by constituency,
          0.67 by municipality) but not which party will win.
        </p>
      </Card>
      <BoujemaaSays
        quote="So, do elections really change things?"
        text="They change who governs at every election. What does not change is who votes: the countryside and the South keep voting, the big cities less and less."
      />
    </div>
  );
}

/* ---------------- About ---------------- */

function AboutPage() {
  const steps = [
    ["Collect", "Official results 2016, 2021, 2026, Tafra constituency files, electoral roll and HCP indicators."],
    ["Clean", "Harmonised region and constituency names, filled missing party votes, computed vote shares and turnout changes."],
    ["Explore", "Turnout by territory, urban/rural, region and party strongholds with pandas, matplotlib and seaborn."],
    ["Model", "Random forests with permutation importance to rank the features that explain turnout."],
    ["Share", "This interface, a Jupyter notebook, an animated film and a presentation page."],
  ];
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="About the project"
        title="Mini-project · Analysis of current-affairs data"
        description="Integrative mini-project of the Advanced Programming course, Master in Artificial Intelligence (2026–2027). Question: what are the main characteristics that influence elections in Morocco?"
      />
      <Card className="flex flex-col items-center gap-6 p-6 sm:flex-row">
        <img src={votescopeLogo} alt="VoteScope logo" className="w-40 shrink-0" />
        <div>
          <h3 className="text-lg font-bold text-[#14243A]">VoteScope Morocco</h3>
          <p className="mt-2 max-w-2xl text-[12px] leading-6 text-[#6B7A8C]">
            The VoteScope emblem combines the map of Morocco in the colours of the flag, a target
            that stands for analysis, and a ballot dropped in the box: looking closely at how
            Moroccans vote.
          </p>
        </div>
      </Card>
      <MissionSection />
      <Card>
        <SectionHeader title="How we worked" subtitle="From raw files to findings" />
        <ol className="grid gap-3 p-5 md:grid-cols-5">
          {steps.map(([title, text], k) => (
            <li key={title} className="rounded-lg bg-[#F7F9FA] p-4">
              <span className="text-[10px] font-bold text-[#C1272D]">Step {k + 1}</span>
              <p className="mt-2 text-[12px] font-bold text-[#14243A]">{title}</p>
              <p className="mt-1 text-[10px] leading-4 text-[#7C8998]">{text}</p>
            </li>
          ))}
        </ol>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat value="3" label="Legislative elections analysed" accent="#14243A" />
        <Stat value="92 + 1,538" label="Constituencies and municipalities" accent="#C1272D" />
        <Stat value="4" label="Research questions answered" accent="#006233" />
      </div>
      <BoujemaaSays
        quote="I'm Boujemaa, and I had questions!"
        text="Do legislative elections bring change? Why does the countryside vote more than the city? This project answers with the numbers."
      />
    </div>
  );
}

/* ---------------- Data Sources ---------------- */

function DataSourcesPage() {
  const sources = [
    ["elections.ma · Ministry of the Interior", "Official results of the 2016, 2021 and 2026 legislative elections.", "https://www.elections.ma"],
    ["Association Tafra", "Results by constituency (legislative 2016 and 2021) and by municipality (municipal 2021). Licence CC BY 4.0.", "https://open.africa"],
    ["listeselectorales.ma", "Composition of the electoral roll on 10 July 2026 (gender, residence, age).", "https://www.listeselectorales.ma/fr/statistiques.aspx"],
    ["HCP · High Commission for Planning", "Unemployment rates 2016–2026 (national, urban, rural).", "https://www.hcp.ma"],
    ["moroccoelections.com", "2026 results by constituency and by party, compiled from elections.ma.", "https://moroccoelections.com"],
  ];
  const datasets = [
    ["Legislative results by party", "2016 · 2021 · 2026", "38 rows"],
    ["Local constituencies (panel)", "2016 · 2021 · 2026", "92 constituencies"],
    ["Municipal results", "2021", "1,538 municipalities"],
    ["Regional results and boundaries", "2016 · 2021 · 2026", "12 regions"],
    ["Electoral roll composition", "2026", "10 groups"],
    ["Unemployment", "2016 – 2026", "12 periods"],
  ];
  const limits = [
    "No local socio-economic data (poverty, education) by constituency.",
    "\"Big city\" is an administrative approximation: a prefecture is mostly urban, a province can contain towns.",
    "2016 regional turnout is the average of the region's constituencies.",
    "2026 votes by party and region are not published in our data: regional maps use seat shares for 2026.",
    "2021 turnout was lifted by combined elections; a correlation does not prove a cause.",
  ];
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Data sources"
        title="Where every number comes from"
        description="All figures in VoteScope come from official or open sources. Analyses were done in Python (pandas, scikit-learn, matplotlib)."
      />
      <Card className="overflow-hidden">
        <SectionHeader title="Sources" subtitle="Official and open data" />
        <div className="divide-y divide-[#EDF0F4]">
          {sources.map(([name, text, url]) => (
            <div key={name} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12px] font-bold text-[#14243A]">{name}</p>
                <p className="text-[10px] text-[#7C8998]">{text}</p>
              </div>
              <a href={url} target="_blank" rel="noreferrer" className="text-[10px] font-bold text-[#006233]">
                {url.replace("https://", "")} ↗
              </a>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <SectionHeader title="Datasets used" subtitle="After cleaning" />
          <table className="w-full text-left text-[11px]">
            <tbody>
              {datasets.map(([name, years, size]) => (
                <tr key={name} className="border-t border-[#EDF0F4] first:border-t-0">
                  <td className="px-5 py-2.5 font-medium text-[#14243A]">{name}</td>
                  <td className="px-3 py-2.5 text-[#7C8998]">{years}</td>
                  <td className="px-5 py-2.5 text-right text-[#526174]">{size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card>
          <SectionHeader title="Limits of the data" subtitle="Read the results with these in mind" />
          <ul className="space-y-2.5 p-5">
            {limits.map((l) => (
              <li key={l} className="flex gap-2 text-[11px] leading-5 text-[#526174]">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#C1272D]" />
                {l}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Note>
        Citation: "Résultats des élections législatives et communales marocaines de 2021", Association
        Tafra, Rabat, 2022 (CC BY 4.0). Party logos and portraits come from the original VoteScope design.
      </Note>
    </div>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [active, setActive] = useState("Overview");
  const [year, setYear] = useState(2026);
  const [partyYear, setPartyYear] = useState(2026);
  const [search, setSearch] = useState("");
  const years = [2016, 2021, 2026];
  const go = (page: string) => {
    setActive(page);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const pageTitle = useMemo(
    () => (active === "Overview" ? "Morocco Electoral Overview" : active),
    [active],
  );
  const subtitles: Record<string, string> = {
    Overview: "A comprehensive view of Morocco's legislative elections.",
    "Electoral Results": "Seats, votes and constituency results for the selected year.",
    "Political Parties": "Every party represented since 2016 and its trajectory.",
    "Regional Analysis": "Turnout and party strength in the 12 regions.",
    "Election Comparison": "2016, 2021 and 2026 side by side.",
    "National Indicators": "Electoral roll, women's representation and unemployment.",
    "2031 Perspectives": "Trends to watch before the next legislative election.",
    "About the Project": "Master IA · Advanced Programming · mini-project.",
    "Data Sources": "Sources, datasets and limits of the data.",
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#263445]">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        active={active}
        setActive={go}
      />

      <main className="min-h-screen lg:ml-[264px]">
        <header className="sticky top-0 z-30 border-b border-[#E3E8ED] bg-white/95 backdrop-blur">
          <div className="flex min-h-[88px] items-center gap-4 px-5 lg:px-8">
            <button
              className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#E3E8ED] text-[#647386] lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Icon name="menu" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-[-0.02em] text-[#14243A]">
                {pageTitle}
              </h1>
              <p className="mt-1 hidden text-[11px] text-[#8290A0] sm:block">
                {subtitles[active]}
              </p>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <div className="hidden items-center rounded-lg border border-[#E1E6EC] bg-[#F7F8FA] p-1 sm:flex">
                {years.map((item) => (
                  <button
                    key={item}
                    onClick={() => setYear(item)}
                    className={`rounded-md px-3 py-1.5 text-[10px] font-bold transition ${
                      year === item
                        ? "bg-white text-[#14243A] shadow-sm ring-1 ring-[#E4E9EF]"
                        : "text-[#8A97A6] hover:text-[#14243A]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <label className="relative hidden xl:block">
                <span className="sr-only">Search the dashboard</span>
                <Icon
                  name="search"
                  className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94A0AD]"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-9 w-56 rounded-lg border border-[#E1E6EC] bg-[#F8F9FB] pl-9 pr-3 text-[11px] outline-none transition placeholder:text-[#9CA7B3] focus:border-[#9AA8B8] focus:bg-white"
                  placeholder="Search parties, regions..."
                />
              </label>
              <div className="hidden h-9 items-center gap-2 border-l border-[#E3E8ED] pl-4 2xl:flex">
                <span className="size-1.5 rounded-full bg-[#006233]" />
                <span className="text-[9px] leading-4 text-[#8996A5]">
                  Latest election
                  <strong className="block font-semibold text-[#526174]">
                    23 Sep 2026 · official results
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] space-y-6 p-5 lg:p-8">
          {active === "Overview" && (
            <>
          <section className="relative isolate overflow-hidden rounded-xl border border-[#DDE4EA] bg-[#14243A] px-7 py-8 text-white lg:px-10 lg:py-12">
            <img
              src={electionsBackground}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0E1A2B] via-[#14243A]/85 to-[#14243A]/20" />
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_360px]">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="rounded border border-white/10 bg-white/[.06] px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-white/70 uppercase">
                    Electoral intelligence
                  </span>
                  <MoroccoFlag />
                </div>
                <h2 className="mt-6 text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] font-bold tracking-[-0.04em]">
                  Understanding Morocco
                  <span className="block text-white/70">Through Electoral Data</span>
                </h2>
                <p className="mt-5 max-w-xl text-[13px] leading-6 text-white/58">
                  Explore parliamentary representation, political dynamics and regional voting
                  patterns through interactive data visualization.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    onClick={() => go("Electoral Results")}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-[11px] font-bold text-[#14243A] transition hover:bg-[#F0F3F6]"
                  >
                    Explore Electoral Results <Icon name="arrow" className="size-4" />
                  </button>
                  <button
                    onClick={() => go("Political Parties")}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/20 px-4 text-[11px] font-bold text-white transition hover:bg-white/10"
                  >
                    Discover Political Parties
                  </button>
                </div>
              </div>
              <div className="hidden justify-end lg:flex">
                <img
                  src={votescopeLogo}
                  alt="VoteScope"
                  className="w-56 rounded-2xl bg-white/90 p-4 shadow-2xl"
                />
              </div>
            </div>
          </section>

          <MissionSection />
          <FiguresSection />
          <PartiesSection partyYear={partyYear} setPartyYear={setPartyYear} />
          <FindingsSection />

          <div className="flex items-center gap-4 pt-3">
            <span className="h-px flex-1 bg-[#DCE3E9]" />
            <span className="text-[9px] font-bold tracking-[0.14em] text-[#8794A3] uppercase">
              Electoral Analytics Dashboard
            </span>
            <span className="h-px flex-1 bg-[#DCE3E9]" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              icon="parties"
              value="27"
              label="Political Parties"
              detail="In the 2026 race · 14 won seats"
              accent="#C1272D"
            />
            <KpiCard
              icon="seats"
              value="395"
              label="Parliamentary Seats"
              detail="House of Representatives"
              accent="#14243A"
            />
            <KpiCard
              icon="map"
              value="12"
              label="Regions"
              detail="Administrative regions"
              accent="#006233"
            />
            <KpiCard
              icon="activity"
              value={`${participation[year]}%`}
              label={`Turnout ${year}`}
              detail={registeredVoters[year]}
              accent="#8B98A7"
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.55fr_.75fr]">
            <Card>
              <SectionHeader
                title="Parliamentary Seats Distribution"
                subtitle={`Seat allocation by political party · ${year} official results`}
                action={
                  <button className="flex items-center gap-2 rounded-lg border border-[#E2E7EC] px-3 py-2 text-[9px] font-bold text-[#667588]">
                    All parties <Icon name="chevron" className="size-3 rotate-90" />
                  </button>
                }
              />
              <SeatsChart year={year} />
            </Card>
            <Card>
              <SectionHeader
                title="Electoral Participation"
                subtitle={`${year} national turnout · % of registered voters`}
              />
              <ParticipationChart year={year} />
            </Card>
          </div>

          <Card>
            <SectionHeader
              title="Electoral Results Across Morocco"
              subtitle="Regional comparison across Morocco's 12 administrative regions"
              action={
                <div className="flex items-center gap-2 rounded-lg border border-[#E2E7EC] px-3 py-2 text-[9px] font-bold text-[#667588]">
                  <Icon name="calendar" className="size-3.5" /> Election {year}
                </div>
              }
            />
            <MoroccoMap year={year} />
          </Card>

          <div>
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.13em] text-[#C1272D] uppercase">
                  Historical comparison
                </p>
                <h2 className="mt-2 text-xl font-bold tracking-[-0.025em] text-[#14243A]">
                  Political Evolution: 2016 — 2021 — 2026
                </h2>
              </div>
              <span className="text-[10px] text-[#8A97A6]">
                Official results · 395 seats each year
              </span>
            </div>
            <div className="grid gap-6 xl:grid-cols-[1.55fr_.75fr]">
              <Card>
                <SectionHeader
                  title="Seat Evolution by Party"
                  subtitle="Comparative parliamentary representation over three cycles"
                  action={
                    <button className="flex items-center gap-2 rounded-lg border border-[#E2E7EC] px-3 py-2 text-[9px] font-bold text-[#667588]">
                      Compare all years <Icon name="chevron" className="size-3 rotate-90" />
                    </button>
                  }
                />
                <EvolutionChart />
              </Card>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <Card className="flex items-center gap-4 p-5">
                  <span className="grid size-11 place-items-center rounded-lg bg-[#E7F2EC] text-[#006233]">
                    <Icon name="plus" />
                  </span>
                  <div>
                    <p className="text-[10px] font-medium text-[#8290A0]">
                      Strongest gain 2021 → 2026
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#14243A]">PJD · +41 seats</p>
                    <p className="mt-1 text-[9px] text-[#A0ABB7]">13 → 54 seats</p>
                  </div>
                </Card>
                <Card className="flex items-center gap-4 p-5">
                  <span className="grid size-11 place-items-center rounded-lg bg-[#F8E9EA] text-[#C1272D]">
                    <Icon name="minus" />
                  </span>
                  <div>
                    <p className="text-[10px] font-medium text-[#8290A0]">
                      Largest loss 2021 → 2026
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#14243A]">RNI · −36 seats</p>
                    <p className="mt-1 text-[9px] text-[#A0ABB7]">102 → 66 seats</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F1F4F7] text-[#52667D]">
                  <Icon name="database" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#14243A]">Data Sources & Methodology</h2>
                  <p className="mt-2 text-[11px] leading-5 text-[#788697]">
                    Official results of the 2016, 2021 and 2026 legislative elections and the 2021
                    municipal elections (elections.ma, Ministry of the Interior), constituency
                    datasets from Association Tafra (CC BY 4.0), HCP indicators. Analyses in
                    Python (pandas, scikit-learn).
                  </p>
                  <button
                    onClick={() => go("Data Sources")}
                    className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold text-[#006233]"
                  >
                    Review methodology <Icon name="arrow" className="size-3.5" />
                  </button>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F1F4F7] text-[#52667D]">
                  <Icon name="eye" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#14243A]">About VoteScope Morocco</h2>
                  <p className="mt-2 text-[11px] leading-5 text-[#788697]">
                    An independent data intelligence interface designed to make electoral
                    information easier to explore, compare and understand.
                  </p>
                  <button
                    onClick={() => go("About the Project")}
                    className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold text-[#006233]"
                  >
                    Learn about the project <Icon name="arrow" className="size-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          </div>

            </>
          )}
          {active === "Electoral Results" && <ElectoralResultsPage year={year} />}
          {active === "Political Parties" && (
            <PoliticalPartiesPage partyYear={partyYear} setPartyYear={setPartyYear} />
          )}
          {active === "Regional Analysis" && <RegionalAnalysisPage year={year} />}
          {active === "Election Comparison" && <ElectionComparisonPage />}
          {active === "National Indicators" && <NationalIndicatorsPage />}
          {active === "2031 Perspectives" && <PerspectivesPage />}
          {active === "About the Project" && <AboutPage />}
          {active === "Data Sources" && <DataSourcesPage />}

          <footer className="flex flex-col justify-between gap-3 border-t border-[#DEE4EA] py-5 text-[9px] text-[#8D99A7] sm:flex-row">
            <p className="flex items-center gap-2 font-semibold text-[#647386]">
              <img src={votescopeEmblem} alt="" className="size-6" />
              VoteScope Morocco | Electoral Data Intelligence
            </p>
            <p>
              Sources: elections.ma (Ministry of the Interior) · Association Tafra (CC BY 4.0) · HCP.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
