import React from "react";
import { MiniHeroBanner } from "@/components/ui/hero-banner";
import { ContentRow, FeaturedRow } from "@/components/ui/content-row";
import { trendingNow, actionMovies, comedyMovies, netflixOriginals, kidsAndFamily } from "@shared/netflix-data";

export default function NewPopular() {
  const featuredContent = trendingNow[0];
  
  // Mix of new and popular content
  const newReleases = [...actionMovies.slice(0, 3), ...comedyMovies.slice(0, 3), ...trendingNow.slice(0, 4)];
  const popularThisWeek = [...trendingNow.slice(2), ...netflixOriginals.slice(0, 4)];

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      {/* Mini Hero Banner */}
      <MiniHeroBanner content={featuredContent} />
      
      {/* Content Rows */}
      <div className="py-8">
        <FeaturedRow
          title="New Releases"
          content={newReleases}
        />
        
        <ContentRow
          title="Popular This Week"
          content={popularThisWeek}
        />
        
        <ContentRow
          title="Top 10 in Your Country"
          content={trendingNow.slice(0, 10)}
        />
        
        <ContentRow
          title="New on Netflix"
          content={[...actionMovies.slice(0, 2), ...comedyMovies.slice(0, 2), ...kidsAndFamily]}
        />
        
        <ContentRow
          title="Coming Soon"
          content={[...netflixOriginals.slice(2), ...trendingNow.slice(4)]}
        />
        
        <ContentRow
          title="Worth the Wait"
          content={netflixOriginals}
          variant="originals"
        />
      </div>
    </div>
  );
}
