import React from "react";
import { useSearchParams } from "react-router-dom";
import { ContentRow } from "@/components/ui/content-row";
import { categories, trendingNow } from "@shared/netflix-data";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  // Simple search functionality - in a real app this would be an API call
  const allContent = [...categories.flatMap(cat => cat.content), ...trendingNow];
  const searchResults = query 
    ? allContent.filter(content => 
        content.title.toLowerCase().includes(query.toLowerCase()) ||
        content.description.toLowerCase().includes(query.toLowerCase()) ||
        content.genres.some(genre => genre.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      <div className="px-4 md:px-16 py-12">
        {query ? (
          <>
            <h1 className="text-white text-3xl font-bold mb-8">
              Search results for "{query}"
            </h1>
            
            {searchResults.length > 0 ? (
              <ContentRow
                title={`${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} found`}
                content={searchResults}
              />
            ) : (
              <div className="text-center py-24">
                <h2 className="text-white text-2xl font-semibold mb-4">
                  No results found
                </h2>
                <p className="text-gray-400 text-lg mb-8">
                  Your search for "{query}" did not have any matches.
                </p>
                <p className="text-gray-400 text-base">
                  Try different keywords or browse our content categories.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-24">
            <h1 className="text-white text-3xl font-bold mb-4">Search</h1>
            <p className="text-gray-400 text-lg">
              Enter a search term to find movies and TV shows.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
