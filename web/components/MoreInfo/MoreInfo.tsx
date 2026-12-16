import { ChevronDownIcon } from "~/components/Icons";
import { formatDate, formatMoney, groupCrew, initials } from "~/lib/format";
import type { MovieDetail } from "~/types/movie";

// <details>/<summary> gives keyboard support and the expanded/collapsed state
// to screen readers without any JavaScript.
function Section({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details
      open={defaultOpen}
      className="expandable group border-border not-first:border-t"
    >
      <summary className="flex h-14 cursor-pointer list-none items-center justify-between px-4 text-[17px] font-semibold -outline-offset-2 group-open:bg-surface-hover hover:bg-surface-hover md:h-16 md:px-6 md:text-lg [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDownIcon className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      {children}
    </details>
  );
}

function Rows({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="px-4 pt-1 pb-4 md:px-6">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex min-h-11 justify-between gap-4 border-b border-border py-3 text-[15px]"
        >
          <dt className="text-muted">{label}</dt>
          <dd className="min-w-0 text-right font-semibold wrap-break-word">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function MoreInfo({ movie }: { movie: MovieDetail }) {
  const crew = groupCrew(movie.crew).map(
    ({ label, names }): [string, string] => [label, names.join(", ")],
  );

  const details: [string, string | null][] = [
    ["Release date", movie.releaseDate && formatDate(movie.releaseDate)],
    ["Runtime", movie.runtime ? `${movie.runtime} minutes` : null],
    ["Original language", movie.originalLanguage],
    ["Age rating", movie.certification],
    // 0 means "unknown" for money, not "free".
    ["Budget", movie.budget ? formatMoney(movie.budget) : null],
    ["Box office", movie.revenue ? formatMoney(movie.revenue) : null],
  ];

  return (
    <section
      aria-labelledby="more-title"
      className="flex max-w-[800px] flex-col gap-4 px-5 md:gap-6 md:px-0"
    >
      <h2 id="more-title" className="text-[22px] font-bold md:text-[26px]">
        More information
      </h2>
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        {movie.cast.length > 0 && (
          <Section title="Cast" defaultOpen>
            <ul className="grid gap-x-8 px-4 pt-2 pb-6 md:grid-cols-2 md:gap-y-4 md:px-6">
              {movie.cast.map((person) => (
                <li
                  key={`${person.name}-${person.character}`}
                  className="flex items-center gap-3.5 pt-3"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-border text-[15px] font-bold text-muted"
                  >
                    {initials(person.name)}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-base font-semibold">
                      {person.name}
                    </span>
                    <span className="text-sm text-muted">
                      as {person.character}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        )}
        {crew.length > 0 && (
          <Section title="Crew">
            <Rows rows={crew} />
          </Section>
        )}
        <Section title="Details">
          <Rows
            rows={details.filter((row): row is [string, string] => !!row[1])}
          />
        </Section>
      </div>
    </section>
  );
}
