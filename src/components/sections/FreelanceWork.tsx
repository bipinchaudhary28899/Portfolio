"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { freelanceWork } from "@/data/portfolio";
import { useLoadingComplete } from "@/context/LoadingContext";

gsap.registerPlugin(ScrollTrigger);

const PAL = {
  accent: "var(--accent)",
  bg:     "color-mix(in srgb, var(--accent) 12%, transparent)",
  border: "color-mix(in srgb, var(--accent) 32%, transparent)",
};

const gradText: React.CSSProperties = {
  background: "linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

type Gig = (typeof freelanceWork)[number];

function GigCard({ gig }: { gig: Gig }) {
  const client = gig.clients?.[0];

  return (
    <article
      className="fw-card rounded-2xl overflow-hidden grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      style={{
        border: "2px solid transparent",
        background:
          "linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(135deg, var(--accent), var(--accent2)) border-box",
        boxShadow: "var(--shadow-card), var(--inset-highlight)",
      }}
    >
      {/* Client site preview */}
      {client && (
        <a
          href={client.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block p-4 sm:p-6 md:p-7"
          style={{ background: "var(--bg-alt)" }}
          aria-label={`Open ${client.name} live site`}
        >
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)", background: "var(--card)" }}
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 px-3 py-2" style={{ borderBottom: "1px solid var(--border)" }}>
              <span className="w-2 h-2 rounded-full" style={{ background: "#ff5f57" }} />
              <span className="w-2 h-2 rounded-full" style={{ background: "#febc2e" }} />
              <span className="w-2 h-2 rounded-full" style={{ background: "#28c840" }} />
              <span className="ml-2 text-[10px] truncate" style={{ color: "var(--muted)" }}>
                {client.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
              </span>
            </div>
            <Image
              src={client.image}
              alt={`${client.name} website`}
              width={1470}
              height={802}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <span
            className="mt-4 inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full transition-opacity group-hover:opacity-80"
            style={{ background: PAL.bg, color: PAL.accent, border: `1px solid ${PAL.border}` }}
          >
            {client.name} · Live site <ArrowUpRight size={13} />
          </span>
        </a>
      )}

      {/* Details */}
      <div className="p-5 sm:p-7 lg:p-8 flex flex-col gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium px-3 py-1 rounded-full inline-flex items-center gap-1"
              style={{ background: "var(--bg)", color: "var(--muted)", border: "1px solid var(--border)" }}>
              <CalendarDays size={11} style={{ opacity: 0.8 }} />
              {gig.period}
            </span>
            <span className="text-xs font-medium px-3 py-1 rounded-full inline-flex items-center gap-1"
              style={{ background: "var(--bg)", color: "var(--muted)", border: "1px solid var(--border)" }}>
              <MapPin size={11} style={{ opacity: 0.8 }} />
              {gig.location}
            </span>
          </div>
          <h3 className="text-xl lg:text-2xl font-black leading-tight mt-3" style={{ color: "var(--fg)" }}>
            {gig.role}
          </h3>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg-dim)" }}>
            {gig.description}
          </p>
        </div>

        <div className="h-px" style={{ background: `linear-gradient(to right, ${PAL.border}, transparent)` }} />

        <ul className="flex flex-col gap-2.5">
          {gig.achievements.map((a, j) => (
            <li key={j} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: "var(--fg-dim)" }}>
              <span className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: PAL.accent }} />
              <span>{a}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-3 gap-2.5">
          {gig.metrics.map((m, j) => (
            <div key={j} className="rounded-xl px-2 py-2.5 text-center"
              style={{ background: PAL.bg, border: `1px solid ${PAL.border}` }}>
              <p className="text-base sm:text-lg font-black tabular-nums leading-none mb-0.5" style={gradText}>{m.value}</p>
              <p className="text-[10px] sm:text-[11px] leading-tight" style={{ color: "var(--muted)" }}>{m.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {gig.tech.map((t) => (
            <span key={t} className="text-[11px] px-2.5 py-1 rounded-full"
              style={{ background: "var(--bg)", color: "var(--muted)", border: "1px solid var(--border)" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function FreelanceWork() {
  const secRef = useRef<HTMLElement>(null);
  const loadingComplete = useLoadingComplete();

  useEffect(() => {
    if (!loadingComplete) return;
    const ctx = gsap.context(() => {
      gsap.set([".fw-label", ".fw-title", ".fw-sub", ".fw-card"], { opacity: 0 });
      const start = () => (window.innerWidth < 768 ? "top 70%" : "top 82%");
      gsap.fromTo(".fw-label", { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out",
          scrollTrigger: { trigger: ".fw-header", start, toggleActions: "play none none none" } });
      gsap.fromTo([".fw-title", ".fw-sub"], { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power4.out",
          scrollTrigger: { trigger: ".fw-header", start, toggleActions: "play none none none" } });
      gsap.utils.toArray<HTMLElement>(".fw-card").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } });
      });
    }, secRef);
    return () => ctx.revert();
  }, [loadingComplete]);

  if (freelanceWork.length === 0) return null;

  return (
    <section
      ref={secRef}
      id="freelance-work"
      className="pt-14 sm:pt-24 pb-14 sm:pb-28 px-6 sm:px-12 lg:px-20"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="fw-header mb-10 sm:mb-14 text-center flex flex-col items-center">
          <p className="fw-label section-label mb-3">Independent</p>
          <h2 className="fw-title font-black tracking-tight leading-none"
            style={{ fontSize: "clamp(2.4rem,5.5vw,5rem)", color: "var(--fg)" }}>
            Freelance Work
          </h2>
          <p className="fw-sub mt-4 text-sm md:text-base leading-relaxed mx-auto" style={{ color: "var(--fg-dim)", maxWidth: "44rem" }}>
            Products I&apos;ve designed, built and run end to end for clients - from architecture to deployment and ongoing support.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {freelanceWork.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>
      </div>
    </section>
  );
}
