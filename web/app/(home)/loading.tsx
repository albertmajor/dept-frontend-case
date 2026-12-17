export default function Loading() {
  return (
    <main className="mx-auto flex max-w-[1264px] flex-col gap-6 px-4 pt-6 pb-10 md:gap-8 md:px-8 md:pt-8 md:pb-16">
      <p role="status" className="sr-only">
        Loading movies…
      </p>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="skeleton h-8 w-64 rounded" />
        <div className="skeleton h-11 w-full rounded-md md:h-10 md:w-[448px]" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="skeleton h-6 w-48 rounded" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="skeleton aspect-[2/3] w-full rounded-lg"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
