import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetails, getBackdropUrl, getImageUrl } from "@/services/tmdb";
import { useStore } from "@/store/useStore";
import { ArrowLeft, Heart, Play, Star, Clock, Calendar } from "lucide-react";
import { useState } from "react";

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toggleFavorite, isFavorite, addToHistory } = useStore();
  const [showTrailer, setShowTrailer] = useState(false);

  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieDetails(Number(id)),
    enabled: !!id,
  });

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!movie) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Filme não encontrado</div>;

  const trailer = movie.videos?.results.find((v) => v.type === "Trailer" && v.site === "YouTube");
  const fav = isFavorite(movie.id);

  const handlePlay = () => { addToHistory(movie.id); if (trailer) setShowTrailer(true); };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <div className="relative w-full h-[50vh] md:h-[70vh]">
        <img src={getBackdropUrl(movie.backdrop_path)} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        <Link to="/" className="absolute top-20 left-4 md:left-12 z-20 p-2 rounded-full bg-secondary/60 backdrop-blur-sm text-foreground hover:bg-secondary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
      </div>

      <div className="relative z-10 mt-[-200px] px-4 md:px-12 flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0 hidden md:block">
          <img src={getImageUrl(movie.poster_path, "w342")} alt={movie.title} className="w-64 rounded-xl shadow-2xl shadow-background/50" />
        </div>

        <div className="flex-1 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-foreground text-shadow mb-2 animate-fade-in">{movie.title}</h1>
          {movie.tagline && <p className="text-muted-foreground italic mb-4">{movie.tagline}</p>}

          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
            <div className="flex items-center gap-1 text-primary">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-semibold">{movie.vote_average.toFixed(1)}</span>
              <span className="text-muted-foreground">({movie.vote_count})</span>
            </div>
            {movie.runtime > 0 && <div className="flex items-center gap-1 text-muted-foreground"><Clock className="w-4 h-4" />{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}min</div>}
            <div className="flex items-center gap-1 text-muted-foreground"><Calendar className="w-4 h-4" />{movie.release_date?.slice(0, 4)}</div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres?.map((g) => <span key={g.id} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium">{g.name}</span>)}
          </div>

          <p className="text-secondary-foreground/80 leading-relaxed mb-8 text-sm md:text-base">{movie.overview}</p>

          <div className="flex items-center gap-3 mb-10">
            <button onClick={handlePlay} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md font-semibold transition-all hover:scale-105">
              <Play className="w-5 h-5 fill-current" />{trailer ? "Ver Trailer" : "Assistir"}
            </button>
            <button onClick={() => toggleFavorite(movie.id)} className={`flex items-center gap-2 px-6 py-3 rounded-md font-semibold transition-all ${fav ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
              <Heart className={`w-5 h-5 ${fav ? "fill-current" : ""}`} />{fav ? "Na lista" : "Minha Lista"}
            </button>
          </div>

          {movie.credits?.cast && movie.credits.cast.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Elenco</h3>
              <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
                {movie.credits.cast.slice(0, 10).map((member) => (
                  <div key={member.id} className="flex-shrink-0 text-center w-20">
                    <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-2 bg-secondary">
                      {member.profile_path ? <img src={getImageUrl(member.profile_path, "w185")} alt={member.name} className="w-full h-full object-cover" loading="lazy" /> : <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">?</div>}
                    </div>
                    <p className="text-xs font-medium text-foreground truncate">{member.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{member.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showTrailer && trailer && (
        <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4 animate-scale-in" onClick={() => setShowTrailer(false)}>
          <div className="w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <iframe src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`} allow="autoplay; encrypted-media" allowFullScreen className="w-full h-full" title={trailer.name} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetail;
