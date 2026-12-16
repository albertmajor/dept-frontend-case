import { SiteHeader } from "~/components/SiteHeader";

const bar = "skeleton rounded";

export default function Loading() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <SiteHeader />
      <main className="mx-auto max-w-[1264px] px-5 pt-16 md:px-8 md:pt-[114px]">
        <p role="status" className="sr-only">
          Loading movie…
        </p>
        <div
          aria-hidden="true"
          className="flex flex-col gap-6 md:flex-row md:items-end md:gap-8 lg:gap-12"
        >
          <div
            className={`${bar} aspect-[2/3] w-[110px] shrink-0 md:w-[200px] lg:w-[260px]`}
          />
          <div className="flex w-full max-w-[720px] flex-col gap-4">
            <div className={`${bar} h-12 w-2/3`} />
            <div className={`${bar} h-5 w-1/2`} />
            <div className={`${bar} h-20 w-full`} />
            <div className={`${bar} h-12 w-40`} />
          </div>
        </div>
      </main>
    </div>
  );
}
