import type { CrewMember, Video } from "~/types/movie";

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (hours === 0) return `${rest}m`;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

/** "2024-03-14" → "14 March 2024". UTC so no time zone can shift the day. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

export function formatMoney(dollars: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(dollars);
}

export function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const letters = [words[0], words.length > 1 ? words.at(-1) : undefined];

  return letters.map((word) => word?.[0]?.toUpperCase() ?? "").join("");
}

const JOB_ORDER = ["Director", "Writer", "Producer", "Music"];
const COUNTABLE_JOBS = new Set(["Director", "Writer", "Producer"]);

/** One entry per job, in the order of the design, with all names for it. */
export function groupCrew(
  crew: CrewMember[],
): { label: string; names: string[] }[] {
  const byJob = new Map<string, string[]>();

  for (const { job, name } of crew) {
    byJob.set(job, [...(byJob.get(job) ?? []), name]);
  }

  const rank = (job: string) => {
    const index = JOB_ORDER.indexOf(job);
    return index === -1 ? JOB_ORDER.length : index;
  };

  return [...byJob]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([job, names]) => ({
      label: names.length > 1 && COUNTABLE_JOBS.has(job) ? `${job}s` : job,
      names,
    }));
}

/** The video behind "Play trailer": a real trailer if there is one. */
export function pickTrailer(videos: Video[]): Video | undefined {
  return videos.find((video) => video.type === "Trailer") ?? videos[0];
}
