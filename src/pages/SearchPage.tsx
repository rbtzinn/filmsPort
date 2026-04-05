import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { searchMovies } from "@/services/tmdb";
import MovieCard from "@/components/MovieCard";
import { Search as SearchIcon } from "lucide-react";
import { useState, useEffect } from "react";

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      if (query) setSearchParams({ q: query });
    }, 400);
    return () => clearTimeout(timer);
  }, [query, setSearchParams]);

  const { data: results, isLoading } = useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: () => searchMovies(debouncedQuery),
    enabled: debouncedQuery.length > 1,
  });

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 pb-20 md:pb-12">
      <div className="max-w-2xl mx-auto mb-10">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar filmes, séries..." className="w-full bg-secondary text-foreground placeholder:text-muted-foreground pl-12 pr-4 py-4 rounded-xl text-lg outline-none border border-border focus:border-primary transition-colors" />
        </div>
      </div>
      {isLoading && <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}
      {results && results.length === 0 && debouncedQuery && <div className="text-center py-20 text-muted-foreground"><p className="text-lg">Nenhum resultado para "{debouncedQuery}"</p></div>}
      {results && results.length > 0 && (
        <div>
          <p className="text-muted-foreground text-sm mb-6">{results.length} resultados para "{debouncedQuery}"</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 md:gap-4">
            {results.map((movie, i) => <div key={movie.id} className="animate-fade-in" style={{ animationDelay: `${i * 30}ms` }}><MovieCard movie={movie} /></div>)}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
