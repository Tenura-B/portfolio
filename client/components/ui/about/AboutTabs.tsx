"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface AboutTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface EducationItem {
  institution: string;
  qualification: string;
  /** e.g. "2024" — leave empty to hide */
  year?: string;
  location: string;
  /** Path in /public — falls back to initials */
  logoSrc?: string;
  /** Background behind the logo, matched to the logo artwork */
  logoBg?: string;
  initials: string;
}

const education: EducationItem[] = [
  {
    institution: "Coventry University (with NIBM)",
    qualification: "BSc (Hons) Computer Science",
    year: "", // TODO: add year
    location: "UK (from Sri Lanka)",
    logoSrc: "/images/coventry.png",
    logoBg: "#015fbc",
    initials: "CU",
  },
  {
    institution: "National Institute of Business Management",
    qualification: "Higher National Diploma in Software Engineering",
    year: "", // TODO: add year
    location: "Sri Lanka",
    logoSrc: "/images/nibm.png",
    logoBg: "#ffffff",
    initials: "NIBM",
  },
];

function EducationList({ items }: { items: EducationItem[] }) {
  return (
    <ul className="w-full rounded-[24px] border border-zinc-200 bg-white overflow-hidden">
      {items.map((item) => (
        <li
          key={item.institution}
          className="flex items-center gap-4 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 border-b border-zinc-200 last:border-b-0"
        >
          <div
            className="relative w-[96px] h-12 sm:w-[116px] sm:h-14 shrink-0 rounded-xl overflow-hidden border border-zinc-200 bg-[#f4f5f7] flex items-center justify-center"
            style={item.logoBg ? { backgroundColor: item.logoBg } : undefined}
          >
            {item.logoSrc ? (
              <Image src={item.logoSrc} alt={`${item.institution} logo`} fill className="object-contain p-2" sizes="116px" />
            ) : (
              <span className="text-[11px] sm:text-xs font-bold tracking-tight text-[#09164f]">{item.initials}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-6">
              <p className="text-[16px] sm:text-[18px] font-medium text-black tracking-[-0.02em] leading-snug">
                {item.institution}
              </p>
              <p className="order-last sm:order-none text-[13px] sm:text-[15px] text-zinc-500 sm:text-right shrink-0">
                {item.location}
              </p>
            </div>
            <p className="mt-0.5 text-[14px] sm:text-[16px] text-zinc-500 leading-snug">
              {item.qualification}
              {item.year ? ` (${item.year})` : ""}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const paragraph ="text-[16px] sm:text-[18px] lg:text-[20px] text-zinc-600 leading-[1.65] tracking-[-0.015em]";
const lead = "text-[22px] sm:text-[26px] lg:text-[30px] font-medium text-black leading-[1.3] tracking-[-0.03em]";

const defaultTabs: AboutTab[] = [
  {
    id: "intro",
    label: "Intro",
    content: (
      <>
        <p className={lead}>I build digital products that are fast, intuitive and built to last.</p>
        <p className={paragraph}>
          I care about the details. When you put real effort into the craft, you don&apos;t just solve a
          problem — you create something people enjoy using and remember long after they&apos;ve closed the tab.
        </p>
        <p className={paragraph}>
          Outside of code, I love sports — mainly cricket and rugby. I&apos;m also an avid gamer, and slightly
          into politics, always keeping an eye on what&apos;s happening around the world.
        </p>
        <p className={paragraph}>
          If you want to work together or just chat about anything, let&apos;s grab a coffee in Sri Lanka or
          jump on a call. Feel free to reach out.
        </p>
      </>
    ),
  },
  {
    id: "experience",
    label: "Experience",
    content: (
      <>
        <p className={lead}>From intern to owning features end to end.</p>
        <p className={paragraph}>
          I started as an intern full stack developer at <span className="text-black">Sphiria Digital Studios</span>,
          grew into a trainee and now work as an associate full stack developer — building booking engines,
          e-commerce stores, admin dashboards and SaaS products for clients.
        </p>
        <p className={paragraph}>
          Alongside that, I work remotely from Sri Lanka as a frontend developer for{" "}
          <span className="text-black">Open Studio TV Inc.</span>, collaborating with a US-based team across
          time zones.
        </p>
      </>
    ),
  },
  {
    id: "education",
    label: "Education",
    content: (
      <>
        <p className={lead}>Learning by building, from day one.</p>
        <EducationList items={education} />
      </>
    ),
  },
  {
    id: "toolkit",
    label: "Toolkit",
    content: (
      <>
        <p className={lead}>The tools I reach for every day.</p>
        <ul aria-label="Toolkit" className="flex flex-wrap gap-2">
          {["Claude Code", "Figma", "Jira", "Antigravity", "GitHub"].map(
            (tool) => (
              <li
                key={tool}
                className="inline-flex items-center rounded-full bg-[#09164f] text-white text-[13px] sm:text-sm font-medium tracking-tight px-3.5 py-1.5"
              >
                {tool}
              </li>
            )
          )}
        </ul>
      </>
    ),
  },
];

export interface AboutTabsProps {
  tabs?: AboutTab[];
}

export default function AboutTabs({ tabs = defaultTabs }: AboutTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pb-14 sm:pb-20">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        {/* Pills */}
        <div role="tablist" aria-label="About sections" className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = tab.id === active?.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`about-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`about-panel-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={`text-sm sm:text-[15px] font-medium tracking-tight px-4 sm:px-5 py-2 rounded-full border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#09164f] border-[#09164f] text-white"
                    : "bg-[#f4f5f7] border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        {active && (
          <div
            key={active.id}
            role="tabpanel"
            id={`about-panel-${active.id}`}
            aria-labelledby={`about-tab-${active.id}`}
            className="mt-8 sm:mt-10 max-w-[900px] flex flex-col gap-5 sm:gap-6 animate-[aboutFade_400ms_ease-out]"
          >
            {active.content}
          </div>
        )}
      </div>

      <style>{`@keyframes aboutFade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
