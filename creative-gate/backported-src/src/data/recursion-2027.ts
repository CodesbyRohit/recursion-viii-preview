// Display language for confirmed content. A name here does not schedule a round.
export const terminology = {
  hackathon: "The Battle of Great Houses",
  domains: "The Three Houses",
  technologies: "The Ancient Magic",
  registration: "The Royal Summons",
  registerNow: "Answer the Summons",
  domainSelection: "Choose Your House",
  problemStatements: "The Prophecies",
  pptSubmission: "The Trial of Seven",
  shortlisting: "Selection of Challengers",
  registrationDesk: "The Royal Gate",
  participantCheckIn: "Entry into the Realm",
  hackathonVenue: "Kings Landing RGIT",
  openingCeremony: "Royal Tourney",
  problemStatementReveal: "The Unveiling of Prophecies",
  codingPeriod: "The Long Night",
  mentoringSession: "Guidance of the Elders",
  evaluationRounds: "The Royal Trials",
  finalPresentation: "The Final Trial",
  leaderboard: "The Scroll of Legends",
  prizePool: "Golden Dragons",
  prizeDistribution: "The Coronation Ceremony",
  closingCeremony: "The Claim to the Throne",
} as const;

export type House = {
  id: "webdev" | "blockchain" | "aiml";
  title: string;
  description: string;
};

export const chapters = [
  { id: "summoning", numeral: "I", title: "The Summoning", topic: "Introduction" },
  { id: "realm", numeral: "II", title: "The Realm Calls", topic: "About" },
  { id: "houses", numeral: "III", title: terminology.domains, topic: "Domains" },
  { id: "decree", numeral: "IV", title: "By Royal Decree", topic: "Rules" },
  { id: "march", numeral: "V", title: "The March Begins", topic: "Timeline" },
  { id: "throne", numeral: "VI", title: "The Royal Treasury", topic: terminology.prizePool },
  { id: "alliance", numeral: "VII", title: "Allies of the Realm", topic: "Sponsors" },
  { id: "claim", numeral: "VIII", title: terminology.registerNow, topic: "FAQ & registration" },
] as const;

export type Chapter = (typeof chapters)[number];

export type RegistrationState =
  | { status: "pending"; announcementUrl?: `https://${string}` }
  | { status: "upcoming"; opensAt?: string; announcementUrl?: `https://${string}` }
  | { status: "open"; url: `https://${string}`; closesAt?: string }
  | { status: "waitlist"; url: `https://${string}` }
  | { status: "closed"; message?: string };

// Destinations are supplied only after organizer review. Also reject malformed
// URLs, embedded credentials and non-HTTPS redirects at the rendering boundary.
export function webLink(value?: string) {
  if (!value || !/^https:\/\/[^/\s]/i.test(value) || /[\s\\]/.test(value)) return;
  try {
    const url = new URL(value);
    if (!url.username && !url.password) return url.href;
  } catch {
    return;
  }
}

export function contactLink(value?: string) {
  if (value && /^mailto:[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(value)) return value;
  return webLink(value);
}

const istDateTime = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

export function formatIST(iso?: string) {
  if (!iso || !Number.isFinite(Date.parse(iso))) return;
  return `${istDateTime.format(new Date(iso))} IST`;
}

// Resolve once per render so the panel and navigation always agree across all 5 states.
// Pending copy preserves the locked Phase 5I.3 phrasing verbatim.
export function registrationView(registration: RegistrationState) {
  if (registration.status === "open") {
    const href = webLink(registration.url);
    if (href) {
      const closes = formatIST(registration.closesAt);
      return {
        status: "open" as const,
        label: terminology.registerNow,
        href,
        external: true,
        heading: "Registration open",
        message: closes
          ? `Complete your entry on the official registration portal before ${closes}.`
          : "Complete your entry on the official registration portal.",
      };
    }
  }
  if (registration.status === "waitlist") {
    const href = webLink(registration.url);
    if (href) {
      return {
        status: "waitlist" as const,
        label: "Join Waitlist",
        href,
        external: true,
        heading: "Waitlist open",
        message: "General entries are full. Join the official waitlist for openings.",
      };
    }
  }
  if (registration.status === "upcoming") {
    const opens = formatIST(registration.opensAt);
    const announcement = webLink(registration.announcementUrl);
    return {
      status: "upcoming" as const,
      label: "Updates",
      href: "#registration",
      external: false,
      announcement,
      heading: "Registration opening soon",
      message: opens
        ? `Entries open on ${opens}. The link will appear here when entries open.`
        : "The link will appear here when entries open.",
    };
  }
  if (registration.status === "closed") {
    return {
      status: "closed" as const,
      label: "Event info",
      href: "#claim",
      external: false,
      heading: "Registration closed",
      message: registration.message?.trim() || "Check the event schedule for updates.",
    };
  }
  const announcement = registration.status === "pending" ? webLink(registration.announcementUrl) : undefined;
  return {
    status: "pending" as const,
    label: "Updates",
    href: "#registration",
    external: false,
    announcement,
    heading: "Registration pending",
    message: "The link will appear here when entries open.",
  };
}

export type Sponsor = {
  name: string;
  tier?: string;
  logo?: string;
  url?: string;
};

export type PrizePool = {
  amountINR: number;
  status: "artwork" | "confirmed";
  cashAmountINR?: number;
  inKindNotes?: string;
  breakdown?: readonly { label: string; value: string }[];
  conditions?: string;
};

export type EventInfo = {
  name: string;
  subtitle: string;
  organizer: string;
  presenterLine?: string;
  venue: string;
  officialUrl?: `https://${string}`;
  socialImageUrl?: `https://${string}`;
  reportingLocation?: string;
  timings?: string;
  participantContact?: string;
  channels: readonly { label: string; url: string }[];
  dates: readonly [string, string];
  tracks: readonly House[];
  eligibility?: string;
  teamSize?: string;
  submissionFormat?: string;
  rules: readonly string[];
  sponsorshipContact?: string;
  sponsors: readonly Sponsor[];
  milestones: readonly { dateTime: string; label: string; title: string }[];
  council: readonly { name: string; role: string }[];
  prize: PrizePool;
  registration: RegistrationState;
};

export const event: EventInfo = {
  // Confirmed for the eighth edition.
  name: "Recursion VIII",
  subtitle: "Game of Codes",
  organizer: "RGIT CodeCell",
  venue: "RGIT, Mumbai",
  dates: ["2027-03-05", "2027-03-06"],
  // Organization profiles published in src/components/layout/Navbar.tsx.
  channels: [
    { label: "Instagram", url: "https://www.instagram.com/rgitcodecell/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/rgit-codecell/" },
  ],
  tracks: [
    { id: "webdev", title: "Web Development", description: "Design and build websites and applications for the browser." },
    { id: "blockchain", title: "Blockchain", description: "Explore shared ledgers, decentralized applications and smart contracts." },
    { id: "aiml", title: "AI/ML", description: "Use data and machine learning to recognize patterns and make predictions." },
  ],
  // An empty list means the organizers have not yet supplied these details.
  rules: [],
  sponsors: [],
  milestones: [],
  council: [],
  prize: { amountINR: 300000, status: "artwork" },
  registration: { status: "pending" },
};

// This configuration accepts confirmed dates only. Reject impossible dates,
// reversed intervals and rollover before creating a public calendar invitation.
export function validDates([start, last]: EventInfo["dates"]) {
  return start <= last && [start, last].every(value =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}

// RFC 5545 escaping helper for text properties.
export function escapeICS(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

// All-day RFC 5545 calendar hold for the published dates only (DTEND is exclusive).
export function buildICS(cfg: EventInfo = event) {
  const [start, last] = cfg.dates;
  const end = new Date(`${last}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + 1);
  const stamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, "") + "Z";
  const descParts = [
    `${cfg.name} — ${cfg.subtitle}, a two-day hackathon by ${cfg.organizer}.`,
    `Venue: ${terminology.hackathonVenue} (${cfg.venue}).`,
    "Note: This calendar entry saves the event dates only. It does not register your team.",
  ];
  const official = webLink(cfg.officialUrl);
  if (official) descParts.push(`Official page: ${official}`);
  const contact = contactLink(cfg.participantContact);
  if (contact) descParts.push(`Contact: ${contact}`);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RGIT CodeCell//Recursion VIII//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:recursion-viii-${start}@rgit-codecell`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start.replaceAll("-", "")}`,
    `DTEND;VALUE=DATE:${end.toISOString().slice(0, 10).replaceAll("-", "")}`,
    `SUMMARY:${escapeICS(`${cfg.name} - ${cfg.subtitle}`)}`,
    `DESCRIPTION:${escapeICS(descParts.join("\n"))}`,
    `LOCATION:${escapeICS(cfg.venue)}`,
    ...(official ? [`URL:${official}`] : []),
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function calendarHref(cfg: EventInfo = event) {
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(buildICS(cfg))}`;
}

export type ValidationReport = {
  mode: "preview" | "launch";
  errors: string[];
  warnings: string[];
  ready: boolean;
};

export function validateEventConfig(cfg: EventInfo = event, mode: "preview" | "launch" = "preview"): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!validDates(cfg.dates)) errors.push("Invalid or reversed event dates.");
  if (!Number.isFinite(cfg.prize.amountINR) || cfg.prize.amountINR < 0) errors.push("Invalid prize pool amount.");
  if (cfg.prize.cashAmountINR !== undefined && (!Number.isFinite(cfg.prize.cashAmountINR) || cfg.prize.cashAmountINR < 0 || cfg.prize.cashAmountINR > cfg.prize.amountINR)) {
    errors.push("Invalid guaranteed cash prize amount.");
  }
  if (cfg.prize.status === "artwork" && cfg.prize.breakdown && cfg.prize.breakdown.length > 0) {
    errors.push("Conflicting prize state: breakdown supplied while prize status is still provisional (artwork).");
  }
  const reg = cfg.registration;
  if (reg.status === "open" && !webLink(reg.url)) errors.push("Open registration requires a valid https:// URL.");
  if (reg.status === "waitlist" && !webLink(reg.url)) errors.push("Waitlist state requires a valid https:// URL.");
  if (reg.status === "upcoming" && reg.opensAt && !Number.isFinite(Date.parse(reg.opensAt))) {
    errors.push("Upcoming registration opensAt is not a valid ISO timestamp.");
  }
  if (reg.status === "open" && reg.closesAt && !Number.isFinite(Date.parse(reg.closesAt))) {
    errors.push("Open registration closesAt is not a valid ISO timestamp.");
  }
  if (cfg.officialUrl && !webLink(cfg.officialUrl)) errors.push("officialUrl must be a valid https:// URL.");
  if (cfg.socialImageUrl && !webLink(cfg.socialImageUrl)) errors.push("socialImageUrl must be a valid https:// URL.");
  for (const s of cfg.sponsors) {
    if (!s.name.trim()) errors.push("Sponsor entry has empty name.");
    if (s.url && !webLink(s.url)) errors.push(`Sponsor "${s.name}" has invalid URL.`);
    if (s.logo && !/^\/(?!\/)(?!.*\.\.)[\w./-]+$/u.test(s.logo)) errors.push(`Sponsor "${s.name}" has invalid local logo path.`);
  }
  for (const c of cfg.channels) {
    if (!webLink(c.url)) errors.push(`Channel "${c.label}" has invalid URL.`);
  }
  for (const m of cfg.milestones) {
    if (!Number.isFinite(Date.parse(m.dateTime))) errors.push(`Milestone "${m.title}" has invalid dateTime.`);
  }
  if (mode === "launch") {
    if (reg.status === "pending") warnings.push("Registration is still pending (no live portal URL).");
    if (cfg.prize.status !== "confirmed") warnings.push("Prize pool is still provisional (artwork).");
    if (!cfg.milestones.length) warnings.push("Detailed event schedule (milestones) is empty.");
    if (!cfg.rules.length) warnings.push("Event rules are unpublished.");
    if (!cfg.sponsors.length) warnings.push("No confirmed sponsors.");
    if (!cfg.participantContact) warnings.push("Participant contact email/URL missing.");
    if (!cfg.officialUrl) warnings.push("Official canonical production URL missing.");
  }
  return { mode, errors, warnings, ready: errors.length === 0 && (mode === "preview" || warnings.length === 0) };
}

if (!validDates(event.dates)) throw new Error("Invalid Recursion event dates");

const calendar = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

// These are calendar dates only. Do not infer a countdown target from midnight.
export type EventDay = { date: string; label: string };
export const eventDays: EventDay[] = event.dates.map((date) => ({
  date, label: calendar.format(new Date(date)),
}));
export const dateRange = calendar
  .formatRange(new Date(event.dates[0]), new Date(event.dates[1]))
  .replace(/\s*–\s*/, "–");
