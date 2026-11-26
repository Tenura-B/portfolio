import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";

interface ContributionDay {
  date: string; // YYYY-MM-DD
  level: number; // 0–4
  label: string; // e.g. "3 contributions on May 2nd."
}

interface ContributionData {
  total: string;
  weeks: (ContributionDay | null)[][]; // columns of 7 (Sun → Sat)
}

const LEVEL_COLORS = ["#e9ecf2", "#c7cde6", "#8e9acd", "#4a5a9e", "#09164f"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Reads the public contribution calendar from GitHub (no token needed). Refreshed daily. */
async function getContributions(username: string): Promise<ContributionData | null> {
  "use cache";
  cacheLife("days");

  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      headers: { "User-Agent": "portfolio-contributions" },
    });
    if (!res.ok) return null;
    const html = await res.text();

    // Hover labels hold the exact counts, keyed by the cell id they describe
    const labels = new Map<string, string>();
    for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      labels.set(m[1], m[2].trim());
    }

    const days: ContributionDay[] = [];
    for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
      const tag = m[0];
      const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
      const level = Number(/data-level="(\d)"/.exec(tag)?.[1] ?? 0);
      const id = /\bid="([^"]+)"/.exec(tag)?.[1];
      if (date) days.push({ date, level, label: (id && labels.get(id)) || date });
    }
    if (days.length === 0) return null;

    days.sort((a, b) => a.date.localeCompare(b.date));

    // Group into week columns, Sunday-first, padding the first week
    const weeks: (ContributionDay | null)[][] = [];
    let week: (ContributionDay | null)[] = Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null);
    for (const day of days) {
      week.push(day);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);

    const total =
      /<h2[^>]*>\s*([\d,]+\s+contributions?\s+in the last year)\s*<\/h2>/i.exec(html)?.[1]?.replace(/\s+/g, " ") ??
      "";

    return { total, weeks };
  } catch {
    return null;
  }
}

export interface GithubContributionsProps {
  username?: string;
  title?: string;
}

export default async function GithubContributions({
  username = "Tenura-B",
  title = "on GitHub",
}: GithubContributionsProps) {
  const data = await getContributions(username);
  if (!data) return null;

  // Month label for a column when it contains the 1st–7th of a month
  const monthLabels = data.weeks.map((week, i) => {
    const first = week.find(Boolean);
    if (!first) return "";
    const d = new Date(`${first.date}T00:00:00Z`);
    return i === 0 || d.getUTCDate() <= 7 ? MONTHS[d.getUTCMonth()] : "";
  });

  return (
    <section className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pb-16 sm:pb-24">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="text-4xl sm:text-5xl md:text-[56px] font-medium text-zinc-900 tracking-[-0.045em] leading-[0.95]">
            {title}
          </h2>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-medium text-black hover:text-zinc-600 transition-colors"
          >
            @{username}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="rounded-[24px] bg-[#f4f5f7] p-4 sm:p-6 lg:p-8">
          <div className="overflow-x-auto pb-1">
            <div className="flex gap-2 sm:gap-3 min-w-[720px]">
              {/* Day labels */}
              <div className="grid grid-rows-[auto_repeat(7,minmax(0,1fr))] gap-[3px] text-[10px] sm:text-[11px] text-zinc-500 pr-1">
                <span className="h-4" />
                {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                  <span key={i} className="flex items-center leading-none">
                    {d}
                  </span>
                ))}
              </div>

              {/* Grid */}
              <div
                className="flex-1 grid gap-[3px]"
                style={{ gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))` }}
              >
                {data.weeks.map((week, wi) => (
                  <div key={wi} className="grid grid-rows-[auto_repeat(7,minmax(0,1fr))] gap-[3px]">
                    <span className="h-4 text-[10px] sm:text-[11px] text-zinc-500 leading-none whitespace-nowrap overflow-visible">
                      {monthLabels[wi]}
                    </span>
                    {week.map((day, di) =>
                      day ? (
                        <span
                          key={day.date}
                          title={day.label}
                          aria-label={day.label}
                          className="block aspect-square w-full rounded-[3px]"
                          style={{ backgroundColor: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
                        />
                      ) : (
                        <span key={`empty-${di}`} className="block aspect-square w-full" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer: total + legend */}
          <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-3">
            {data.total && (
              <p className="text-sm sm:text-[15px] font-medium text-black tracking-tight">{data.total}</p>
            )}
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-500">
              <span className="mr-1">Less</span>
              {LEVEL_COLORS.map((c) => (
                <span key={c} className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[3px]" style={{ backgroundColor: c }} />
              ))}
              <span className="ml-1">More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
