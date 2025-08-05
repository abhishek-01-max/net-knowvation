import React from "react";
import { MiniHeroBanner } from "@/components/ui/hero-banner";
import { ContentRow } from "@/components/ui/content-row";
import { actionMovies, comedyMovies, horrorMovies, trendingNow } from "@shared/netflix-data";

export default function Movies() {
  // Filter only movies (content with duration instead of seasons)
  const movies = trendingNow.filter(content => "duration" in content);
  const featuredMovie = actionMovies[0] || movies[0];

  const allMovies = [...actionMovies, ...comedyMovies, ...horrorMovies];

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      {/* Mini Hero Banner */}
      <MiniHeroBanner content={featuredMovie} />
      
      {/* Content Rows */}
      <div className="py-8">
        <ContentRow
          title="Action & Adventure"
          content={actionMovies}
        />
        
        <ContentRow
          title="Comedy Movies"
          content={comedyMovies}
        />
        
        <ContentRow
          title="Horror Movies"
          content={horrorMovies}
        />
        
        <ContentRow
          title="Netflix Original Films"
          content={allMovies.filter(movie => movie.isOriginal)}
          variant="originals"
        />
        
        <ContentRow
          title="Trending Movies"
          content={movies}
        />
        
        <ContentRow
          title="Recently Added"
          content={allMovies.slice().reverse()}
        />
      </div>
    </div>
  );
}
