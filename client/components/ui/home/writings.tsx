"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

export interface ExperienceHighlight {
  title: string;
  subtitle?: string;
}

export interface ExperienceRow {
  id: string;
  company: string;
  role: string;
  /** e.g. "Sydney, Australia (Hybrid from SL)" */
  location?: string;
  /** e.g. "2025 â€” Present" â€” leave empty to hide */
  period?: string;
  /** Path in /public, e.g. "/images/sphiria-logo.png" â€” falls back to a monogram */
  logoSrc?: string;
  /** "cover" = dark artwork shown edge-to-edge height on a black card; "contain" = wordmark on white */
  logoFit?: "cover" | "contain";
  /**
   * Up to 9 cards arranged around the logo:
   * [0] top-left  [1] top-wide  [2] top-right
   * [3] mid-left  [4] mid-right
   * [5] low-left  [6] low-right
   * [7] bottom-wide-left  [8] bottom-wide-right
   */
  highlights?: ExperienceHighlight[];
}

const defaultExperience: ExperienceRow[] = [
  {
    id: "sphiria-associate",
    company: "Sphiria Digital Studios",
    role: "Associate Full Stack Developer",
    location: "Sri Lanka (Remote)",
    period: "Present",
    logoSrc: "/images/sphiria logo.jpg",
    logoFit: "cover",
    highlights: [
      { title: "End-to-end ownership", subtitle: "Database to UI" },
      { title: "Booking engines, storefronts & dashboards" },
      { title: "Client-facing delivery" },
      { title: "Full-stack features", subtitle: "APIs + front end" },
      { title: "Admin dashboards", subtitle: "Orders, inventory & analytics" },
      { title: "E-commerce builds", subtitle: "Storefronts & checkout" },
      { title: "Production releases", subtitle: "Shipping to live clients" },
      { title: "Grew from intern to associate" },
      { title: "Next.js Â· Node.js Â· TypeScript", subtitle: "Core stack" },
    ],
  },
  {
    id: "open-studio-frontend",
    company: "Open Studio TV Inc.",
    role: "Frontend Developer",
    location: "United States (Remote from SL)",
    period: "Present",
    logoSrc: "/images/oslogo.png",
    logoFit: "contain",
    highlights: [
      { title: "Remote, US team", subtitle: "Working from Sri Lanka" },
      { title: "Building production-ready front ends" },
      { title: "Pixel-perfect UI" },
      { title: "Responsive by default", subtitle: "Mobile-first layouts" },
      { title: "Performance focused", subtitle: "Fast, lightweight pages" },
      { title: "Design to code", subtitle: "Figma to React & Next.js" },
      { title: "Component systems", subtitle: "Reusable UI building blocks" },
      { title: "Cross-timezone collaboration" },
      { title: "React Â· Next.js Â· TypeScript", subtitle: "Core stack" },
    ],
  },
];

/** Grid placement + tone for each of the 9 highlight slots (desktop) */
const SLOTS: { place: string; wide?: boolean }[] = [
  { place: "lg:col-start-1 lg:row-start-1" },
  { place: "lg:col-start-2 lg:col-span-2 lg:row-start-1", wide: true },
  { place: "lg:col-start-4 lg:row-start-1" },
  { place: "lg:col-start-1 lg:row-start-2" },
  { place: "lg:col-start-4 lg:row-start-2" },
  { place: "lg:col-start-1 lg:row-start-3" },
  { place: "lg:col-start-4 lg:row-start-3" },
  { place: "lg:col-start-1 lg:col-span-2 lg:row-start-4", wide: true },
  { place: "lg:col-start-3 lg:col-span-2 lg:row-start-4", wide: true },
];

/** Soft light gradients, cycled across the highlight cards */
const GRADIENTS = [
  "bg-gradient-to-br from-[#eef6c8] via-[#e4f3ea] to-[#dce8ff]", // lime â†’ mint â†’ sky
  "bg-gradient-to-br from-[#ffe8d9] via-[#fde9ee] to-[#efe6ff]", // peach â†’ blush â†’ lilac
  "bg-gradient-to-br from-[#dff5ee] via-[#e6effc] to-[#ece5ff]", // mint â†’ ice â†’ lavender
  "bg-gradient-to-br from-[#e0efff] via-[#eaeaff] to-[#f7e9ff]", // sky â†’ periwinkle â†’ orchid
  "bg-gradient-to-br from-[#fff5d6] via-[#ffeedd] to-[#ffe4e6]", // butter â†’ apricot â†’ rose
];

function initialsOf(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function HighlightsGrid({ row }: { row: ExperienceRow }) {
  const highlights = (row.highlights || []).slice(0, SLOTS.length);

  return (
    <div className="grid grid-cols-2 grid-flow-row-dense lg:grid-flow-row lg:grid-cols-4 lg:grid-rows-[minmax(92px,auto)_minmax(112px,auto)_minmax(112px,auto)_minmax(92px,auto)] gap-2 sm:gap-2.5 max-w-[860px] mx-auto">
      {/* Center logo card */}
      <div className="col-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-2 lg:row-span-2 rounded-xl border border-white/70 bg-gradient-to-br from-[#eaf6d6] via-[#e6eefc] to-[#f4e8ff] p-3 sm:p-4 flex flex-col">
        <div
          className={`relative rounded-lg overflow-hidden flex items-center justify-center ${
            row.logoSrc && row.logoFit === "cover"
              ? "self-center aspect-square h-[180px] sm:h-[200px]"
              : row.logoSrc
                ? "flex-1 min-h-[180px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                : "flex-1 min-h-[180px] bg-gradient-to-br from-[#eef1fb] via-white to-[#e4e9fa]"
          }`}
        >
          {row.logoSrc ? (
            <Image
              src={row.logoSrc}
              alt={`${row.company} logo`}
              fill
              className={row.logoFit === "cover" ? "object-cover" : "object-contain p-4 sm:p-6"}
              sizes="(max-width: 1024px) 100vw, 420px"
            />
          ) : (
            <span className="text-6xl sm:text-7xl font-semibold tracking-[-0.06em] text-[#09164f]">
              {initialsOf(row.company)}
            </span>
          )}
        </div>
        <p className="mt-3 text-center text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-black">
          {row.company.split(" ")[0]} highlights
        </p>
      </div>

      {highlights.map((h, i) => {
        const slot = SLOTS[i];
        return (
          <div
            key={`${h.title}-${i}`}
            className={`${slot.place} ${slot.wide ? "col-span-2" : "col-span-1"} ${
              GRADIENTS[i % GRADIENTS.length]
            } rounded-xl border border-white/70 p-3.5 sm:p-4 flex flex-col justify-start lg:justify-end min-w-0 break-words ${
              slot.wide ? "min-h-0 sm:min-h-[84px]" : "min-h-[88px] sm:min-h-[92px]"
            } lg:min-h-[92px]`}
          >
            <p
              className={
                slot.wide
                  ? "text-[15px] sm:text-[18px] font-normal text-black tracking-[-0.02em] leading-snug"
                  : "text-[12px] sm:text-[14px] font-semibold uppercase text-black tracking-[-0.01em] leading-tight"
              }
            >
              {h.title}
            </p>
            {h.subtitle && (
              <p className="mt-1.5 lg:mt-1 text-[11px] sm:text-[12px] text-zinc-500 leading-snug">
                {h.subtitle}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export interface WorkExperienceProps {
  title?: string;
  subtitle?: string;
  experience?: ExperienceRow[];
}

export default function WorkExperience({
  title = "work experience",
  subtitle,
  experience = defaultExperience,
}: WorkExperienceProps) {
  const [openId, setOpenId] = useState<string | null>(
    experience.find((r) => r.highlights && r.highlights.length > 0)?.id ?? null
  );

  return (
    <section
      id="experience"
      className="mx-2 sm:mx-3 lg:mx-4 bg-[#f4f5f7] rounded-[24px] text-black font-['Inter',Arial,sans-serif] antialiased pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12 lg:pb-14"
    >
      {/* Inner padding = page gutter minus the section's outer margin, so the title lines up with other sections */}
      <div className="max-w-[1818px] mx-auto px-2 sm:px-3 md:px-5 lg:px-8 xl:px-10">
       <div>
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 sm:gap-4 mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-5xl sm:text-6xl md:text-[66px] lg:text-[76px] font-medium text-zinc-900 tracking-[-0.045em] leading-[0.95]">
            {title}
          </h2>
          {subtitle && (
            <p className="max-w-[420px] text-[14px] sm:text-[15px] text-zinc-500 leading-relaxed lg:text-right lg:pb-1.5">
              {subtitle}
            </p>
          )}
        </div>

        {/* Rows */}
        <div className="w-full border-t border-zinc-300/70">
          {experience.map((row) => {
            const expandable = !!row.highlights && row.highlights.length > 0;
            const isOpen = expandable && openId === row.id;

            const header = (
              <>
                <div className="col-span-9 lg:col-span-4 min-w-0">
                  <h3 className="text-[20px] sm:text-[24px] lg:text-[28px] font-semibold uppercase text-black tracking-[-0.03em] leading-tight">
                    {row.company}
                  </h3>
                  <p className="mt-1 text-[14px] sm:text-[15px] text-zinc-700">
                    {row.role}
                  </p>
                </div>
                {row.location ? (
                  <p className="col-span-12 order-last lg:order-none lg:col-span-4 text-[13px] sm:text-[15px] text-zinc-500 lg:text-center">
                    {row.location}
                  </p>
                ) : (
                  <span className="hidden lg:block lg:col-span-4" />
                )}
                <div className="col-span-3 lg:col-span-4 flex items-center justify-end gap-3 sm:gap-4">
                  {row.period && (
                    <span className="text-[13px] sm:text-[15px] text-zinc-500 tabular-nums whitespace-nowrap">
                      {row.period}
                    </span>
                  )}
                  {expandable && (
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "bg-[#09164f] border-[#09164f] text-white rotate-45"
                          : "border-zinc-300 text-zinc-600 group-hover:border-black group-hover:text-black"
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </>
            );

            return (
              <div key={row.id} className="border-b border-zinc-300/70 last:border-b-0">
                {expandable ? (
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : row.id)}
                    aria-expanded={isOpen}
                    className="group w-full grid grid-cols-12 items-center gap-x-4 gap-y-1.5 py-6 sm:py-8 text-left cursor-pointer"
                  >
                    {header}
                  </button>
                ) : (
                  <div className="w-full grid grid-cols-12 items-center gap-x-4 gap-y-1.5 py-6 sm:py-8">
                    {header}
                  </div>
                )}

                {expandable && (
                  <div
                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div
                        className="pb-8 sm:pb-10 transition-opacity duration-500"
                        style={{ opacity: isOpen ? 1 : 0 }}
                      >
                        <HighlightsGrid row={row} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
       </div>
      </div>
    </section>
  );
}
