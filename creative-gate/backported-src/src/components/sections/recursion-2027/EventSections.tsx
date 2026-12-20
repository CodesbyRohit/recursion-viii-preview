import { ArrowUp, ArrowUpRight, CalendarPlus, ChevronDown } from "lucide-react";
import { calendarHref, dateRange, contactLink, event, registrationView, terminology, webLink, type EventInfo, type Sponsor, type RegistrationState } from "@/data/recursion-2027";
import layout from "./experience.module.css";
import styles from "./chapters.module.css";
import { CouncilCrest, Flourish, SealStar } from "./Ornaments";
import { SoundtrackCredits } from "./Soundtrack";

export { Domains } from "./Banners";
export { Timeline } from "./Timeline";

type EventDetails = { dates: string; venue: string };

export function About({ organizer, venue, dates, subtitle }: EventDetails & Pick<EventInfo, "organizer" | "subtitle">) {
  return (
    <div className={styles.call}>
      <Flourish />
      <p>Bring a problem you care about. Find people who see it differently and build something you can put in their hands.</p>
      <p>Recursion VIII · {subtitle} is {organizer}’s flagship hackathon — {terminology.hackathon}. Join us on <strong>{dates}</strong> at <strong>{terminology.hackathonVenue}</strong> ({venue}).</p>
    </div>
  );
}

export function Rules({ rules, eligibility, teamSize, submissionFormat }:
  Pick<EventInfo, "rules" | "eligibility" | "teamSize" | "submissionFormat">) {
  const charter = [
    ["Eligibility", eligibility, "Participation criteria pending"],
    ["Team format", teamSize, "Team size to be announced"],
    [`${terminology.pptSubmission} (Submissions)`, submissionFormat, "Requirements to follow"],
  ];
  const entries = rules.filter(rule => rule.trim());
  return (
    <div className={styles.decree}>
      <div className={styles.paper}>
        <p className={styles.label}>Hackathon charter</p>
        <Flourish />
        {(!entries.length || charter.some(([, value]) => value)) && (
          <dl>
            {charter.map(([title, value, fallback]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{value || fallback}</dd>
              </div>
            ))}
          </dl>
        )}
        {entries.map((rule, index) => (
          <details key={rule}>
            <summary>Rule {index + 1}<ChevronDown aria-hidden="true" /></summary>
            <p>{rule}</p>
          </details>
        ))}
        <p className={styles.signature}>{event.organizer}</p>
      </div>
      <div className={styles.seal} aria-hidden="true"><span><SealStar /></span></div>
    </div>
  );
}

function Partner({ name, logo, url }: Sponsor) {
  const href = webLink(url);
  const content = (
    <>
      {logo && /^\/(?!\/)(?!.*\.\.)[\w./-]+$/u.test(logo) && (
        <picture>
          <img src={logo} alt="" width={180} height={84} loading="lazy" decoding="async" />
        </picture>
      )}
      {name}
    </>
  );
  return <li>{href ? <a href={href}>{content}</a> : content}</li>;
}

export function Sponsors({ sponsors, sponsorshipContact }: Pick<EventInfo, "sponsors" | "sponsorshipContact">) {
  const inquiry = contactLink(sponsorshipContact);
  const tiers = new Map<string, Sponsor[]>();
  for (const partner of sponsors) {
    if (!partner.name.trim()) continue;
    const tier = partner.tier?.trim() || "Sponsors";
    if (!tiers.has(tier)) tiers.set(tier, []);
    tiers.get(tier)?.push(partner);
  }
  return (
    <div className={styles.allies}>
      {tiers.size ? (
        Array.from(tiers, ([tier, partners], index) => (
          <div key={tier} className={styles.tier} data-featured={index === 0 && partners.length === 1}>
            <h3>{tier}</h3>
            <ul>
              {partners.map(partner => <Partner key={partner.name} {...partner} />)}
            </ul>
          </div>
        ))
      ) : (
        <>
          <CouncilCrest />
          <Flourish />
          <p>{event.organizer} will announce the sponsors of {event.name} here as partnerships are confirmed.</p>
        </>
      )}
      {inquiry && <a className={layout.action} href={inquiry}>Partnership inquiry <ArrowUpRight aria-hidden="true" size={16} /></a>}
    </div>
  );
}

export function FAQ({ dates, venue }: EventDetails) {
  const view = registrationView(event.registration);
  return (
    <div className={styles.faq}>
      <details>
        <summary>When and where is the hackathon?<ChevronDown aria-hidden="true" /></summary>
        <p>{dates} at {terminology.hackathonVenue} ({venue}). {event.timings} {event.reportingLocation}</p>
      </details>
      <details>
        <summary>Which domains ({terminology.domains}) can I choose?<ChevronDown aria-hidden="true" /></summary>
        <p>Explore {event.tracks.map(track => track.title).join(", ")} in{" "}
          <a href="#houses">{terminology.domains}</a>. {terminology.problemStatements} (problem statements) are pending.</p>
      </details>
      <details>
        <summary>Who organizes the hackathon?<ChevronDown aria-hidden="true" /></summary>
        <p>{event.organizer} organizes {event.name} ({terminology.hackathon}) at {terminology.hackathonVenue} ({venue}).</p>
      </details>
      <details>
        <summary>How does {terminology.registration} (registration) work?<ChevronDown aria-hidden="true" /></summary>
        <p>{view.status === "pending"
          ? "Saving the dates adds a calendar reminder only. You’ll need to register separately when entries open."
          : view.status === "open"
            ? `Select ${terminology.registerNow} to open the registration portal and submit your entry.`
            : "Registration has ended. The event schedule is still available in The March Begins."}</p>
      </details>
    </div>
  );
}

export function Registration({ registration }: { registration: RegistrationState }) {
  const view = registrationView(registration);
  const contact = contactLink(event.participantContact);
  return (
    <div className={styles.registration} id="registration" tabIndex={-1}>
      <Flourish />
      <h3>{terminology.registration}</h3>
      <p>Hackathon Registration<br />{dateRange} · {terminology.hackathonVenue}, Mumbai</p>
      <p><strong>{view.heading}.</strong> {view.message}</p>
      {view.external ? (
        <a className={layout.action} href={view.href} target="_blank" rel="noopener noreferrer">
          {view.label} <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      ) : view.status === "closed" ? (
        <a className={layout.action} href="#march">View schedule <ArrowUp aria-hidden="true" size={16} /></a>
      ) : (
        <a className={layout.action} download="recursion-viii.ics" href={calendarHref(event)}>
          Save the dates <CalendarPlus aria-hidden="true" size={17} />
        </a>
      )}
      {contact && <a className={styles.inquiry} href={contact}>Contact {event.organizer}</a>}
    </div>
  );
}

export function EventFooter({ organizer, venue, council, channels }: Pick<EventInfo, "organizer" | "venue" | "council" | "channels">) {
  return (
    <footer className={layout.footer}>
      <div>
        <span>{organizer} · {venue}</span>
        {council.length > 0 && (
          <details>
            <summary>Organizing council</summary>
            {council.map(({ name, role }) => <p key={name}>{name} · {role}</p>)}
          </details>
        )}
      </div>
      <div className={styles.channels}>
        {channels.map(({ label, url }) => {
          const href = webLink(url);
          return href && label.trim() ? <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a> : null;
        })}
        <SoundtrackCredits />
      </div>
      <a href="#summoning">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </footer>
  );
}
