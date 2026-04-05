import { useStore } from "@/store/useStore";
import { useQueries } from "@tanstack/react-query";
import { getMovieDetails } from "@/services/tmdb";
import MovieCard from "@/components/MovieCard";
import { Heart } from "lucide-react";

const MyList = () => {
  const { favorites } = useStore();

  const queries = useQueries({
    queries: favorites.map((id) => ({
      queryKey: ["movie", id],
      queryFn: () => getMovieDetails(id),
    })),
  });

  const movies = queries.filter((q) => q.data).map((q) => q.data!);
  const isLoading = queries.some((q) => q.isLoading);

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 pb-20 md:pb-12">
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
        <Heart className="w-7 h-7 text-primary fill-primary" />Minha Lista
      </h1>
      {isLoading && <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}
      {!isLoading && movies.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <Heart className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p className="text-lg">Sua lista está vazia</p>
          <p className="text-sm mt-1">Adicione filmes clicando no ❤️</p>
        </div>
      )}
      {movies.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 md:gap-4">
          {movies.map((movie, i) => <div key={movie.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}><MovieCard movie={movie} /></div>)}
        </div>
      )}
    </div>
  );
};

export default MyList;
