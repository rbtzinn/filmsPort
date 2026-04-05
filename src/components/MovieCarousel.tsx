import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

interface MovieCarouselProps { title: string; movies: Movie[]; }

const MovieCarousel = ({ title, movies }: MovieCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -el.clientWidth * 0.8 : el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (!movies.length) return null;

  return (
    <section className="relative group/carousel mb-8">
      <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 px-4 md:px-12">{title}</h2>
      <div className="relative">
        {canScrollLeft && (
          <button onClick={() => scroll("left")} className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-r from-background/80 to-transparent flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity">
            <ChevronLeft className="w-8 h-8 text-foreground" />
          </button>
        )}
        {canScrollRight && (
          <button onClick={() => scroll("right")} className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-l from-background/80 to-transparent flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity">
            <ChevronRight className="w-8 h-8 text-foreground" />
          </button>
        )}
        <div ref={scrollRef} onScroll={checkScroll} className="flex gap-3 overflow-x-auto px-4 md:px-12 pb-2" style={{ scrollbarWidth: "none" }}>
          {movies.map((movie, i) => <MovieCard key={movie.id} movie={movie} index={i} />)}
        </div>
      </div>
    </section>
  );
};

export default MovieCarousel;
