import React from "react";
import { MiniHeroBanner } from "@/components/ui/hero-banner";
import { ContentRow } from "@/components/ui/content-row";
import { trendingNow, netflixOriginals, documentaries } from "@shared/netflix-data";

export default function TVShows() {
  // Filter only TV shows (content with seasons)
  const tvShows = trendingNow.filter(content => "seasons" in content);
  const originalShows = netflixOriginals.filter(content => "seasons" in content);
  
  const featuredShow = tvShows[0] || trendingNow[0];

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      {/* Mini Hero Banner */}
      <MiniHeroBanner content={featuredShow} />
      
      {/* Content Rows */}
      <div className="py-8">
        <ContentRow
          title="Popular TV Shows"
          content={tvShows}
        />
        
        <ContentRow
          title="Netflix Original Series"
          content={originalShows}
          variant="originals"
        />
        
        <ContentRow
          title="Documentaries & Docuseries"
          content={documentaries}
        />
        
        <ContentRow
          title="Trending TV Shows"
          content={tvShows.slice().reverse()}
        />
        
        <ContentRow
          title="Binge-Worthy Series"
          content={[...tvShows, ...originalShows].slice(0, 8)}
        />
      </div>
    </div>
  );
}
