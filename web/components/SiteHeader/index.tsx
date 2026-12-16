import Link from "next/link";

import { ArrowLeftIcon } from "~/components/Icons";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-14 max-w-[1264px] items-center justify-between gap-3 pr-2 pl-5 md:h-18 md:px-8">
        <Link
          href="/"
          prefetch
          className="flex min-h-11 items-center rounded-md text-[17px] font-bold md:text-xl"
        >
          Movie Search Case
        </Link>
        <Link
          href="/"
          prefetch
          className="group flex min-h-11 items-center gap-1.5 rounded-md px-3 text-[15px] font-semibold text-brand-400 hover:underline md:gap-2 md:px-0"
        >
          <ArrowLeftIcon className="size-4.5 duration-200 ease-out group-hover:-translate-x-1 group-focus-visible:-translate-x-1 motion-safe:transition-[translate]" />
          <span>
            Back<span className="max-md:sr-only"> to movies</span>
          </span>
        </Link>
      </div>
    </header>
  );
}
