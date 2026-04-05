const MovieCardSkeleton = () => (
  <div className="flex-shrink-0 w-[160px] md:w-[200px] rounded-lg overflow-hidden bg-secondary animate-pulse">
    <div className="aspect-[2/3]" />
  </div>
);

export const CarouselSkeleton = () => (
  <section className="mb-8">
    <div className="h-6 w-40 bg-secondary rounded mb-3 mx-4 md:mx-12 animate-pulse" />
    <div className="flex gap-3 px-4 md:px-12">
      {Array.from({ length: 8 }).map((_, i) => <MovieCardSkeleton key={i} />)}
    </div>
  </section>
);

export const HeroBannerSkeleton = () => (
  <div className="w-full h-[70vh] md:h-[85vh] bg-secondary animate-pulse" />
);
