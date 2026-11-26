import Image from "next/image";
import { ArrowUpRight, Sparkles, type LucideIcon } from "lucide-react";

export interface ProductItem {
  id: string;
  name: string;
  /** Small label above the title, e.g. "SaaS", "Mobile app" */
  category?: string;
  description: string;
  /** Path in /public for a product icon/logo — otherwise `icon` is used */
  iconSrc?: string;
  /** Extra classes for the logo image, e.g. a zoom to trim whitespace */
  iconClassName?: string;
  icon?: LucideIcon;
  /** Optional status pill, e.g. "Live", "Beta", "In progress" */
  status?: string;
  /** Button text + link; without a link the button shows as "Coming soon" */
  ctaLabel?: string;
  ctaHref?: string;
}

/** Same soft light gradients used across the site */
const GRADIENTS = [
  "bg-gradient-to-br from-[#eef6c8] via-[#e4f3ea] to-[#dce8ff]",
  "bg-gradient-to-br from-[#ffe3c8] via-[#f8ecef] to-[#e6edfd]",
  "bg-gradient-to-br from-[#dff5ee] via-[#e6effc] to-[#ece5ff]",
];

const defaultProducts: ProductItem[] = [
  {
    id: "hotelia",
    name: "Hotelia",
    category: "SaaS",
    description:
      "Hotel management SaaS for running reservations, rooms, guests and daily operations from one cloud dashboard.",
    iconSrc: "/images/Hotelia.png",
    iconClassName: "scale-[1.45]",
    status: "Live",
    ctaLabel: "Live demo",
    // Opens WhatsApp chat (+94 76 280 1192) with a pre-filled message
    ctaHref: `https://wa.me/94762801192?text=${encodeURIComponent("Hi Tenura, I'd like to see a live demo of Hotelia.")}`,
  },
  {
    id: "take-me",
    name: "Take Me",
    category: "Mobile app",
    description: "A mobile app I'm currently building — more details coming soon.", // TODO: one-line description
    iconSrc: "/images/takeme.png",
    iconClassName: "scale-[1.08]",
    status: "In progress",
  },
];

export interface ProductsListProps {
  products?: ProductItem[];
}

export default function ProductsList({ products = defaultProducts }: ProductsListProps) {
  return (
    <section className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pb-16 sm:pb-24">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        <div className="rounded-[24px] bg-[#f4f5f7] p-3 sm:p-4 lg:p-5">
          <ul className="flex flex-col gap-3 sm:gap-4">
            {products.map((product, i) => {
              const Icon = product.icon ?? Sparkles;
              const isLive = product.status?.toLowerCase() === "live";

              return (
                <li
                  key={product.id}
                  className="flex flex-col md:flex-row md:items-center gap-5 md:gap-8 rounded-[20px] bg-white border border-zinc-200/80 p-5 sm:p-6 lg:p-7"
                >
                  {/* Icon */}
                  <div
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl overflow-hidden flex items-center justify-center ${
                      product.iconSrc
                        ? "bg-white border border-zinc-200"
                        : `border border-white/70 ${GRADIENTS[i % GRADIENTS.length]}`
                    }`}
                  >
                    {product.iconSrc ? (
                      <Image
                        src={product.iconSrc}
                        alt={`${product.name} logo`}
                        fill
                        className={`object-contain ${product.iconClassName ?? ""}`}
                        sizes="64px"
                      />
                    ) : (
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#09164f]" />
                    )}
                  </div>

                  {/* Title + Description */}
                  <div className="flex-1 min-w-0">
                    {product.category && (
                      <p className="mb-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] text-zinc-500">
                        {product.category}
                      </p>
                    )}
                    <h2 className="text-[22px] sm:text-[24px] font-medium text-black tracking-[-0.03em] leading-tight">
                      {product.name}
                    </h2>
                    <p className="mt-1.5 max-w-[720px] text-[14.5px] sm:text-[15.5px] text-zinc-600 leading-[1.6]">
                      {product.description}
                    </p>
                  </div>

                  {/* Status + Action */}
                  <div className="flex items-center gap-3 shrink-0">
                    {product.status && (
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium px-2.5 py-1 rounded-full border whitespace-nowrap ${
                          isLive
                            ? "text-emerald-700 bg-emerald-50 border-emerald-100"
                            : "text-amber-700 bg-amber-50 border-amber-100"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${isLive ? "bg-emerald-500" : "bg-amber-500"}`}
                        />
                        {product.status}
                      </span>
                    )}
                    {product.ctaHref ? (
                      <a
                        href={product.ctaHref}
                        target={product.ctaHref.startsWith("http") ? "_blank" : undefined}
                        rel={product.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group"
                        aria-label={`${product.ctaLabel ?? "Live demo"} of ${product.name}`}
                      >
                        <span className="inline-flex items-center gap-2 bg-[#09164f] text-white text-sm font-semibold pl-5 pr-4 py-2.5 rounded-full group-hover:bg-[#0d1f6e] transition-colors whitespace-nowrap">
                          {product.ctaLabel ?? "Live demo"}
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center text-sm font-semibold text-zinc-400 bg-[#f4f5f7] border border-zinc-200 px-5 py-2.5 rounded-full whitespace-nowrap cursor-default">
                        Coming soon
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
