/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA, type Photo } from "@/data/resume";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

// Tile shapes on wider screens. Square + square lines up with
// portrait (3:4) + landscape (3:2), so all three columns end level.
const SHAPE_CLASS: Record<Photo["shape"], string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[3/1]",
};

function PhotoTile({
  photo,
  className,
  delay,
}: {
  photo: Photo;
  className: string;
  delay: number;
}) {
  return (
    <BlurFade delay={delay}>
      <div className="overflow-hidden rounded-xl border bg-muted">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className={cn(
            "w-full object-cover transition-transform duration-500 hover:scale-[1.03]",
            className
          )}
        />
      </div>
    </BlurFade>
  );
}

export default function PhotosSection() {
  const columns = ([1, 2, 3] as const).map((col) =>
    DATA.photos.filter((photo) => photo.column === col)
  );
  const wide = DATA.photos.filter((photo) => photo.column === "wide");

  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Photos</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          {DATA.photosHeading}
        </h2>
      </div>

      {/* Phones: simple two-column grid, wide photo across the bottom. */}
      <div className="grid grid-cols-2 gap-2 sm:hidden">
        {DATA.photos.map((photo, idx) => (
          <div
            key={photo.src}
            className={photo.column === "wide" ? "col-span-2" : undefined}
          >
            <PhotoTile
              photo={photo}
              delay={BLUR_FADE_DELAY * 18 + idx * 0.05}
              className={
                photo.column === "wide" ? "aspect-[2/1]" : "aspect-square"
              }
            />
          </div>
        ))}
      </div>

      {/* Wider screens: three columns, then the wide photo. */}
      <div className="hidden sm:flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2 items-start">
          {columns.map((photos, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-2">
              {photos.map((photo, idx) => (
                <PhotoTile
                  key={photo.src}
                  photo={photo}
                  delay={BLUR_FADE_DELAY * 18 + (colIdx * 2 + idx) * 0.05}
                  className={SHAPE_CLASS[photo.shape]}
                />
              ))}
            </div>
          ))}
        </div>
        {wide.map((photo) => (
          <PhotoTile
            key={photo.src}
            photo={photo}
            delay={BLUR_FADE_DELAY * 18 + 0.35}
            className={SHAPE_CLASS[photo.shape]}
          />
        ))}
      </div>
    </div>
  );
}
