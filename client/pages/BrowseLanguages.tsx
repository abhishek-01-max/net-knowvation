import React from "react";
import { ContentRow } from "@/components/ui/content-row";
import { trendingNow, actionMovies, comedyMovies, netflixOriginals } from "@shared/netflix-data";

export default function BrowseLanguages() {
  // Simulate content organized by language/region
  const englishContent = [...actionMovies, ...comedyMovies];
  const internationalContent = trendingNow.filter(content => 
    content.title.includes("Money Heist") || content.title.includes("Dark") || content.title.includes("Squid Game")
  );
  const koreanContent = trendingNow.filter(content => 
    content.title.includes("Squid Game")
  );
  const spanishContent = trendingNow.filter(content => 
    content.title.includes("Money Heist")
  );

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      <div className="px-4 md:px-16 py-12">
        <h1 className="text-white text-4xl font-bold mb-8">Browse by Languages</h1>
        
        <div className="space-y-8">
          <ContentRow
            title="English Movies & TV"
            content={englishContent}
          />
          
          <ContentRow
            title="International Movies & TV"
            content={internationalContent}
          />
          
          <ContentRow
            title="Korean Movies & TV"
            content={[...koreanContent, ...trendingNow.slice(6, 8)]}
          />
          
          <ContentRow
            title="Spanish Movies & TV"
            content={[...spanishContent, ...netflixOriginals.slice(0, 3)]}
          />
          
          <ContentRow
            title="Hindi Movies & TV"
            content={trendingNow.slice(1, 5)}
          />
          
          <ContentRow
            title="Japanese Movies & TV"
            content={trendingNow.slice(3, 7)}
          />
          
          <ContentRow
            title="French Movies & TV"
            content={netflixOriginals.slice(1, 4)}
          />
        </div>
      </div>
    </div>
  );
}
