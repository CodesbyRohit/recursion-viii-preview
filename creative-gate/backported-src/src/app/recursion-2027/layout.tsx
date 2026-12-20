import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import type { ReactNode } from "react";
import ChapterNavigation from "@/components/sections/recursion-2027/ChapterNavigation";
import { SoundtrackProvider } from "@/components/sections/recursion-2027/Soundtrack";
import { chapters, dateRange, event, registrationView, terminology, webLink } from "@/data/recursion-2027";
import styles from "@/components/sections/recursion-2027/experience.module.css";

// The shared layout also serves earlier editions. Scope this variable to VIII.
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", preload: false });

const title = `${event.name} — ${event.subtitle}`;
const description = `${event.organizer} presents ${title}, ${terminology.hackathon} (hackathon) at ${terminology.hackathonVenue} (${event.venue}) on ${dateRange}. Explore ${terminology.domains}, ${terminology.prizePool} (prize pool) and ${terminology.registration} (registration) details.`;
const canonical = webLink(event.officialUrl);
const socialImage = webLink(event.socialImageUrl);

export const metadata: Metadata = {
  title,
  description,
  ...(canonical ? { alternates: { canonical } } : {}),
  openGraph: {
    title,
    description,
    type: "website",
    ...(canonical ? { url: canonical } : {}),
    ...(socialImage ? { images: [{ url: socialImage, alt: title }] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title,
    description,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  robots: { index: false, follow: false, noarchive: true },
};

export default function ExperienceLayout({ children }: { children: ReactNode }) {
  const { label, status, href, external } = registrationView(event.registration);
  return (
    <SoundtrackProvider>
      <div className={`${styles.experience} ${cinzel.variable}`}>
        <a className={styles.skip} href="#main-quest">Skip to event</a>
        <ChapterNavigation
          chapters={chapters}
          homeHref="/"
          registration={{ label, status, href, external }}
        />
        {children}
      </div>
    </SoundtrackProvider>
  );
}
