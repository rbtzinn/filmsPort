import { Movie } from "@/types/movie";
import { getImageUrl } from "@/services/tmdb";
import { useStore } from "@/store/useStore";
import { Heart, Play, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface MovieCardProps { movie: Movie; index?: number; }

const MovieCard = ({ movie, index = 0 }: MovieCardProps) => {
  const { toggleFavorite, isFavorite } = useStore();
  const fav = isFavorite(movie.id);

  return (
    <Link to={`/movie/${movie.id}`} className="group relative flex-shrink-0 w-[160px] md:w-[200px] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl hover:shadow-primary/10" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="aspect-[2/3] relative">
        <img src={getImageUrl(movie.poster_path)} alt={movie.title} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-300 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
          <Play className="w-10 h-10 text-primary fill-primary mb-2" />
          <p className="text-xs text-foreground font-medium text-center px-2 line-clamp-2">{movie.title}</p>
        </div>
        <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
          <Star className="w-3 h-3 text-primary fill-primary" />
          <span className="text-xs font-semibold text-foreground">{movie.vote_average.toFixed(1)}</span>
        </div>
        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(movie.id); }} className={`absolute top-2 right-2 p-1.5 rounded-full transition-all duration-200 ${fav ? "bg-primary text-primary-foreground" : "bg-background/60 text-muted-foreground hover:text-primary backdrop-blur-sm"}`}>
          <Heart className={`w-3.5 h-3.5 ${fav ? "fill-current" : ""}`} />
        </button>
      </div>
    </Link>
  );
};

export default MovieCard;
