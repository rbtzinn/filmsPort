import { useQuery } from "@tanstack/react-query";
import { getTrending, getPopular, getTopRated, getUpcoming, getNowPlaying } from "@/services/tmdb";
import HeroBanner from "@/components/HeroBanner";
import MovieCarousel from "@/components/MovieCarousel";
import { HeroBannerSkeleton, CarouselSkeleton } from "@/components/Skeletons";

const Index = () => {
  const trending = useQuery({ queryKey: ["trending"], queryFn: getTrending });
  const popular = useQuery({ queryKey: ["popular"], queryFn: getPopular });
  const topRated = useQuery({ queryKey: ["topRated"], queryFn: getTopRated });
  const upcoming = useQuery({ queryKey: ["upcoming"], queryFn: getUpcoming });
  const nowPlaying = useQuery({ queryKey: ["nowPlaying"], queryFn: getNowPlaying });

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {trending.isLoading ? <HeroBannerSkeleton /> : trending.data ? <HeroBanner movies={trending.data.slice(0, 5)} /> : null}
      <div className="mt-[-40px] relative z-10 space-y-2">
        {trending.isLoading ? <CarouselSkeleton /> : <MovieCarousel title="🔥 Em Alta" movies={trending.data || []} />}
        {nowPlaying.isLoading ? <CarouselSkeleton /> : <MovieCarousel title="🎬 Em Cartaz" movies={nowPlaying.data || []} />}
        {popular.isLoading ? <CarouselSkeleton /> : <MovieCarousel title="⭐ Populares" movies={popular.data || []} />}
        {topRated.isLoading ? <CarouselSkeleton /> : <MovieCarousel title="🏆 Mais Bem Avaliados" movies={topRated.data || []} />}
        {upcoming.isLoading ? <CarouselSkeleton /> : <MovieCarousel title="📅 Em Breve" movies={upcoming.data || []} />}
      </div>
    </div>
  );
};

export default Index;
