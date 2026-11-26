import Link from "next/link";
import { ArrowRight, Code2, LayoutTemplate, Lightbulb } from "lucide-react";

export interface AboutService {
  title: string;
  description: string;
  icon: "code" | "layout" | "idea";
}

export interface AboutServicesProps {
  title?: string;
  services?: AboutService[];
  toolkit?: string[];
  ctaTitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

const ICONS = {
  code: Code2,
  layout: LayoutTemplate,
  idea: Lightbulb,
};

/** Same soft light gradients used across the site */
const GRADIENTS = [
  "bg-gradient-to-br from-[#eef6c8] via-[#e4f3ea] to-[#dce8ff]",
  "bg-gradient-to-br from-[#ffe3c8] via-[#f8ecef] to-[#e6edfd]",
  "bg-gradient-to-br from-[#dff5ee] via-[#e6effc] to-[#ece5ff]",
];

const defaultServices: AboutService[] = [
  {
    title: "Full-stack development",
    description:
      "End-to-end features — data models, APIs and the interfaces on top — built to be fast, secure and easy to maintain.",
    icon: "code",
  },
  {
    title: "Frontend & UI engineering",
    description:
      "Responsive, pixel-careful interfaces that turn designs into smooth, production-ready experiences.",
    icon: "layout",
  },
  {
    title: "Product thinking",
    description:
      "Understanding the business and the user first, so every feature I ship actually moves something forward.",
    icon: "idea",
  },
];

const defaultToolkit = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "REST APIs",
  "Admin Dashboards",
  "E-commerce",
];

export default function AboutServices({
  title = "what I do",
  services = defaultServices,
  toolkit = defaultToolkit,
  ctaTitle = "Have a project in mind?",
  ctaText = "Let's work together",
  ctaHref = "#contact",
}: AboutServicesProps) {
  return (
    <section className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pt-8 sm:pt-12 pb-16 sm:pb-24">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        <h2 className="text-4xl sm:text-5xl md:text-[56px] font-medium text-zinc-900 tracking-[-0.045em] leading-[0.95] mb-8 sm:mb-10">
          {title}
        </h2>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <div
                key={service.title}
                className={`${GRADIENTS[i % GRADIENTS.length]} rounded-[24px] border border-white/70 p-6 sm:p-7 lg:p-8 flex flex-col min-h-[220px]`}
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/80 text-[#09164f]">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="mt-auto pt-10 text-[20px] sm:text-[22px] font-medium text-black tracking-[-0.03em] leading-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-[14.5px] sm:text-[15px] text-zinc-600 leading-[1.6]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Toolkit */}
        <div className="mt-10 sm:mt-12 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 border-t border-zinc-200 pt-6 sm:pt-8">
          <span className="text-xs sm:text-[13px] text-zinc-500 tracking-tight shrink-0">Toolkit</span>
          <ul aria-label="Toolkit" className="flex flex-wrap gap-1.5 sm:gap-2">
            {toolkit.map((tool) => (
              <li
                key={tool}
                className="inline-flex items-center rounded-full bg-[#09164f] text-white text-xs sm:text-[13px] font-medium tracking-tight px-3 sm:px-3.5 py-1 sm:py-1.5"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-12 sm:mt-16 rounded-[24px] bg-[#f4f5f7] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-[28px] sm:text-[36px] lg:text-[44px] font-medium text-black tracking-[-0.04em] leading-[1.05]">
            {ctaTitle}
          </p>
          <Link
            href={ctaHref}
            className="group inline-flex items-center justify-center gap-2 self-start md:self-auto bg-[#09164f] text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#0d1f6e] transition-colors whitespace-nowrap"
          >
            {ctaText}
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
