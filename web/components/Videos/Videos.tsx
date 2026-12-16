import { PlayIcon } from "~/components/Icons";
import { SafeImage } from "~/components/SafeImage/SafeImage";
import { TrailerButton } from "~/components/Trailer/Trailer";
import type { Video } from "~/types/movie";

export function Videos({ videos }: { videos: Video[] }) {
  if (videos.length === 0) return null;

  return (
    <section
      aria-labelledby="videos-title"
      className="flex flex-col gap-4 md:gap-6"
    >
      <h2
        id="videos-title"
        className="px-5 text-[22px] font-bold md:px-0 md:text-[26px]"
      >
        Videos
      </h2>
      {/* A sideways scroller on phones, a grid from tablet up. */}
      <ul className="flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 py-1 md:-my-1 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3">
        {videos.map((video) => (
          <li
            key={video.key}
            className="relative w-[260px] shrink-0 snap-start overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:bg-surface-hover has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-brand-400 md:w-auto"
          >
            <div className="relative aspect-video overflow-hidden bg-surface-hover">
              <SafeImage
                src={`https://img.youtube.com/vi/${encodeURIComponent(video.key)}/hqdefault.jpg`}
                alt=""
                fill
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 260px"
                className="object-cover"
              />
              <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-background md:size-14">
                <PlayIcon className="size-4.5 md:size-[22px]" />
              </span>
              <span className="absolute right-2 bottom-2 rounded bg-background px-1.5 py-0.5 text-xs md:right-3 md:bottom-3 md:text-[13px]">
                <span className="sr-only">Duration </span>
                {video.duration}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 p-3 md:gap-1 md:p-4">
              <h3 className="text-[15px] font-semibold md:text-base">
                {/* Stretched over the whole card to make all of it clickable. */}
                <TrailerButton
                  video={video}
                  className="block cursor-pointer text-left outline-none after:absolute after:inset-0"
                >
                  <span className="sr-only">Play </span>
                  {video.name}
                </TrailerButton>
              </h3>
              <p className="text-[13px] text-muted md:text-sm">{video.type}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
