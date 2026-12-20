"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Menu, X } from "lucide-react";
import type { Chapter, registrationView } from "@/data/recursion-2027";
import { prepareEnvironment } from "./ChapterEnvironment";
import { SoundtrackDrawerControl, SoundtrackToggle } from "./Soundtrack";
import styles from "./experience.module.css";

type NavigationProps = {
  chapters: readonly Chapter[];
  homeHref: string;
  registration: Pick<ReturnType<typeof registrationView>, "status" | "label" | "href" | "external">;
};

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function setProgress(node: HTMLElement | SVGElement, property: string, progress: number) {
  const value = progress.toFixed(4);
  if (node.style.getPropertyValue(property) !== value) node.style.setProperty(property, value);
}

export default function ChapterNavigation({ chapters, homeHref, registration }: NavigationProps) {
  const RegistrationIcon = registration.status === "open" ? ArrowRight : ArrowDown;
  const menu = useRef<HTMLDetailsElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = chapters.map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (sections.length !== chapters.length || !menu.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const index = menu.current;
    const bar = index.closest("header");
    const journey = sections[0].closest<HTMLElement>("[data-journey]");
    const map = document.querySelector<HTMLElement>("#march [data-route-map]");
    const ink = map?.querySelectorAll<SVGElement | HTMLElement>("[data-route-ink]");
    const experience = bar?.parentElement;
    // The first measurement and every hash jump must use final, in-flow heights.
    experience?.setAttribute("data-ready", "");
    const track = meter.current;
    const nativeMeter = CSS.supports("animation-timeline: scroll(root)");
    const supportsOpening = CSS.supports("view-timeline: --rv8-opening block") &&
      CSS.supports("timeline-scope: --rv8-opening") &&
      CSS.supports("animation-range: exit-crossing 0% exit-crossing 100%");
    const { connection, deviceMemory } = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const economical = connection?.saveData || connection?.effectiveType?.endsWith("2g");
    let update: (offset: number) => void = () => {};
    function onScroll() { update(window.scrollY); }

    let previous = -1;
    let intent = 0;
    let lastTravel = -1;
    let width = window.innerWidth;
    let portrait = width < window.innerHeight;
    function cancelJump() { intent++; }

    // Long smooth hash scrolls can outrun painting even with a warm cache.
    // Leave adjacent links, modified clicks and ordinary scrolling native.
    async function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.target || link.hasAttribute("download")) return;
      const request = ++intent;
      const target = document.getElementById(link.hash.slice(1));
      const section = target?.closest<HTMLElement>("[data-chapter]");
      if (!target || !section || !bar) return;
      const adjacent = Math.abs(sections.indexOf(section) - previous) < 2;
      bar.toggleAttribute("data-step", adjacent);
      if (adjacent) {
        // Give the courtyard the native scroll duration to load and decode.
        // Do not wait for artwork or fetch it on the initial hero visit.
        if (section.id === "realm") void prepareEnvironment(section);
        // Let the browser perform its default anchor action before restoring
        // direct navigation for deep links and history traversals.
        requestAnimationFrame(() => bar.removeAttribute("data-step"));
        return;
      }

      event.preventDefault();
      const ready = prepareEnvironment(section);
      if (ready) {
        // A stalled decoration must never block access to event information.
        let timer = 0;
        const timeout = new Promise<void>((resolve) => { timer = window.setTimeout(resolve, 1200); });
        await Promise.race([ready, timeout]);
        window.clearTimeout(timer);
      }
      if (request !== intent || !section.isConnected) return;
      if (window.location.hash === link.hash) {
        // Manual scrolling can leave the previous fragment in the URL. Setting
        // it again is a no-op, and shouldn't add a duplicate history entry.
        target.scrollIntoView({ behavior: "instant" });
        target.focus({ preventScroll: true });
      } else {
        // Fragment navigation preserves browser focus, deep links and history.
        window.location.hash = link.hash;
      }
      onScroll();
    }

    // Measure on layout changes. Scrolling only updates CSS and the current chapter.
    function measure() {
      const viewport = window.innerHeight;
      // A phone rotation changes every preceding svh section. Preserve the
      // reading location without interfering with address bar or keyboard resizes.
      const rotated = width !== window.innerWidth && portrait !== (window.innerWidth < viewport);
      width = window.innerWidth;
      portrait = width < viewport;
      const top = window.scrollY;
      const starts = sections.map((section) => section.getBoundingClientRect().top + top);
      const end = document.documentElement.scrollHeight - viewport;
      // The portrait chart puts the second marker 77% down the map.
      // Keep a minimum drawing distance on short landscape charts.
      const chart = map?.getBoundingClientRect();
      const mapStart = (chart?.top ?? 0) + top - viewport * .88;
      const mapTravel = Math.max(viewport * .35, (chart?.height ?? 0) * .77);
      const distance = Math.max(1, starts[1] - starts[0]);
      const animate = !reduced.matches;
      const native = animate && supportsOpening;
      // On low-memory phones, data saver or 2G, keep the illustrated
      // route complete and the prize lit without repainting them on scroll.
      const detail = animate && !(width < 768 && (economical || (deviceMemory ?? Infinity) <= 2));
      experience?.toggleAttribute("data-native", native);
      journey?.toggleAttribute("data-detail", !economical);
      journey?.toggleAttribute("data-cinematic", animate);
      if (native || !animate) {
        journey?.style.removeProperty("--rv8-travel");
        bar?.style.removeProperty("--rv8-travel");
        journey?.removeAttribute("data-approach");
      }
      let lastRoute = -1;
      let lastOffset = -1;
      let lastOpening = -1;
      update = (offset) => {
        if (!nativeMeter && track) track.style.transform = `scaleX(${clamp(offset / Math.max(1, end))})`;
        // One native chapter of travel. Use absolute progress so jumps and Back
        // reconstruct the same frame without replaying a timeline.
        if (journey && animate) {
          const progress = clamp((offset - starts[0]) / distance);
          lastTravel = progress;
          journey.toggleAttribute("data-passed", progress >= .38);
          if (!native && progress !== lastOpening) {
            lastOpening = progress;
            setProgress(journey, "--rv8-travel", progress);
            journey.toggleAttribute("data-approach", progress > 0 && progress < .82);
            const headerProgress = progress < .59 ? Math.min(.08, progress) : Math.min(.85, progress);
            if (bar) setProgress(bar, "--rv8-travel", headerProgress);
          }
        }
        const route = detail ? clamp((offset - mapStart) / mapTravel) : 1;
        if (route !== lastRoute) {
          lastRoute = route;
          ink?.forEach((node) => setProgress(node, "--rv8-march", route));
        }

        let current = 0;
        starts.forEach((start, i) => {
          if (start <= offset + viewport * .38) current = i;
          if (sections[i].id === "throne") {
            // Keep the shared light and foreground in phase. Do not invalidate
            // inherited styles on the other chapters as they enter the viewport.
            const remaining = clamp((start - viewport * .14 - offset) / (viewport * .78));
            const light = detail ? remaining * remaining : 0;
            if (light !== lastOffset) {
              lastOffset = light;
              setProgress(sections[i], "--rv8-offset", light);
            }
          }
        });
        if (offset >= end - 1) current = sections.length - 1;
        if (current !== previous) {
          previous = current;
          setActive(current);
        }
      };
      if (rotated && previous >= 0 && window.matchMedia("(pointer: coarse)").matches) {
        if (lastTravel > 0 && lastTravel < 1 && animate) {
          window.scrollTo({ top: starts[0] + lastTravel * distance, behavior: "instant" });
        } else {
          const chapter = sections[previous];
          const focused = document.activeElement;
          const reading = focused && chapter.contains(focused) && focused !== chapter
            ? focused
            : chapter.querySelector("details[open] summary") ?? chapter;
          const block = portrait && reading !== chapter ? "center" : "start";
          reading.scrollIntoView({ behavior: "instant", block });
        }
        onScroll();
      } else {
        update(top);
      }
    }

    // On very short screens the shared brief can extend below the fold.
    // Use the smallest native scroll needed to read it, without moving focus.
    function revealBrief(event: Event) {
      const house = event.target;
      if (!(house instanceof HTMLDetailsElement) || !house.open) return;
      const brief = house.lastElementChild;
      if (brief && brief.getBoundingClientRect().bottom > window.innerHeight) {
        brief.scrollIntoView({ block: "nearest", behavior: reduced.matches ? "instant" : "smooth" });
      }
    }

    function dismiss(e: Event) {
      if (index.open && !index.contains(e.target as Node)) index.open = false;
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && index.open) {
        index.open = false;
        index.querySelector("summary")?.focus();
      }
    }

    // Environment chapters already have a proximity signal. Only the two
    // texture-only chapters need observation here.
    const stone = "IntersectionObserver" in window ? new IntersectionObserver((entries, watcher) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-stone", "");
        watcher.unobserve(entry.target);
      }
    }, { rootMargin: "480px 0px" }) : null;
    for (const section of sections) {
      if (section.id !== "decree" && section.id !== "march") continue;
      if (stone) stone.observe(section);
      else section.setAttribute("data-stone", "");
    }

    // Avoid an html :has([open]) invalidation on unrelated disclosure taps.
    function lockMenu() {
      document.documentElement.classList.toggle(styles.menuOpen, index.open);
    }
    index.addEventListener("toggle", lockMenu);
    lockMenu();

    // The initial observer delivery follows layout, including hash restores.
    const observer = new ResizeObserver(measure);
    sections.forEach((section) => observer.observe(section));
    if (map) observer.observe(map);
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", measure);
    reduced.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    const houses = document.getElementById("houses");
    houses?.addEventListener("toggle", revealBrief, true);
    experience?.addEventListener("click", navigate);
    window.addEventListener("popstate", cancelJump);
    window.addEventListener("wheel", cancelJump, { passive: true });
    document.addEventListener("pointerdown", cancelJump);
    document.addEventListener("keydown", cancelJump);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      observer.disconnect();
      stone?.disconnect();
      index.removeEventListener("toggle", lockMenu);
      document.documentElement.classList.remove(styles.menuOpen);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", measure);
      reduced.removeEventListener("change", measure);
      cancelJump();
      houses?.removeEventListener("toggle", revealBrief, true);
      experience?.removeEventListener("click", navigate);
      window.removeEventListener("popstate", cancelJump);
      window.removeEventListener("wheel", cancelJump);
      document.removeEventListener("pointerdown", cancelJump);
      document.removeEventListener("keydown", cancelJump);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [chapters]);

  return (
    <>
      <header className={styles.bar} data-interior={active > 0}>
        {/* Native document navigation preserves Back after native chapter hash changes. */}
        <a href={homeHref} className={styles.brand} aria-label="RGIT CodeCell home">
          <picture>
            <img src="/recursion-2027/brand/codecell-header.webp"
              srcSet="/recursion-2027/brand/codecell-header.webp 1x, /recursion-2027/brand/codecell-header@2x.webp 2x"
              width={192} height={60} alt="" decoding="async" />
          </picture>
        </a>
        <div className={styles.tools}>
          <details ref={menu} className={styles.index}>
            <summary>
              <Menu size={20} aria-hidden="true" />
              <X size={20} aria-hidden="true" />
              <span>Chapters</span>
            </summary>
            <nav aria-label="Chapter index">
              {chapters.map(({ id, numeral, title, topic }, i) => (
                <a key={id} href={`#${id}`} aria-current={active === i ? "location" : undefined}
                  onClick={() => { if (menu.current) menu.current.open = false; }}>
                  <span>{numeral}</span>{title}<small>{topic}</small>
                </a>
              ))}
              <SoundtrackDrawerControl />
            </nav>
          </details>
          <SoundtrackToggle />
          <a className={styles.registerLink} href={registration.href}
            aria-label={`${registration.label}, registration ${registration.status}${registration.external ? ", external portal" : ""}`}
            {...(registration.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {registration.label} <RegistrationIcon size={16} aria-hidden="true" />
          </a>
        </div>
        <div ref={meter} className={styles.progress} aria-hidden="true" />
      </header>
      <nav className={styles.rail} aria-label="Chapter shortcuts">
        {chapters.map(({ id, title, numeral }, i) => (
          <a key={id} href={`#${id}`} aria-label={`${numeral}. ${title}`}
             aria-current={active === i ? "location" : undefined}>
            <span>{numeral}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
