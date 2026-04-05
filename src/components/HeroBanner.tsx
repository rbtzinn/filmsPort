import { Movie } from "@/types/movie";
import { getBackdropUrl } from "@/services/tmdb";
import { useStore } from "@/store/useStore";
import { Play, Info, Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const HeroBanner = ({ movies }: { movies: Movie[] }) => {
  const [current, setCurrent] = useState(0);
  const { toggleFavorite, isFavorite } = useStore();

  useEffect(() => {
    if (movies.length <= 1) return;
    const interval = setInterval(() => setCurrent((c) => (c + 1) % movies.length), 8000);
    return () => clearInterval(interval);
  }, [movies.length]);

  if (!movies.length) return null;
  const movie = movies[current];
  const fav = isFavorite(movie.id);

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
      {movies.map((m, i) => (
        <div key={m.id} className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}>
          <img src={getBackdropUrl(m.backdrop_path)} alt={m.title} className="w-full h-full object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent" />

      <div className="absolute bottom-16 md:bottom-24 left-4 md:left-12 right-4 md:right-1/2 z-10">
        <div className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1 bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
              <Star className="w-3.5 h-3.5 fill-primary" />{movie.vote_average.toFixed(1)}
            </div>
            <span className="text-muted-foreground text-sm">{movie.release_date?.slice(0, 4)}</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground text-shadow mb-4 leading-tight">{movie.title}</h1>
          <p className="text-sm md:text-base text-secondary-foreground/80 line-clamp-3 mb-6 max-w-xl">{movie.overview}</p>
          <div className="flex items-center gap-3">
            <Link to={`/movie/${movie.id}`} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-semibold transition-all duration-200 hover:scale-105">
              <Play className="w-5 h-5 fill-current" />Assistir
            </Link>
            <Link to={`/movie/${movie.id}`} className="flex items-center gap-2 bg-secondary/80 hover:bg-secondary text-secondary-foreground px-6 py-3 rounded-md font-semibold transition-all backdrop-blur-sm">
              <Info className="w-5 h-5" />Mais Info
            </Link>
            <button onClick={() => toggleFavorite(movie.id)} className={`p-3 rounded-full transition-all ${fav ? "bg-primary text-primary-foreground" : "bg-secondary/60 text-secondary-foreground hover:bg-secondary backdrop-blur-sm"}`}>
              <Heart className={`w-5 h-5 ${fav ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {movies.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {movies.slice(0, 5).map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`h-1 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-primary" : "w-4 bg-muted-foreground/40"}`} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroBanner;
