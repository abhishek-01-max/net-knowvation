import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Play, Plus, ThumbsUp, ThumbsDown, Share, Download, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContentRow } from "@/components/ui/content-row";
import { categories, trendingNow } from "@shared/netflix-data";

export default function TitleDetail() {
  const { id } = useParams<{ id: string }>();
  const [isInMyList, setIsInMyList] = useState(false);
  
  // Find the content by ID (in a real app, this would be an API call)
  const allContent = [...categories.flatMap(cat => cat.content), ...trendingNow];
  const content = allContent.find(item => item.id === id);

  if (!content) {
    return (
      <div className="min-h-screen bg-netflix-black pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-4xl font-bold mb-4">Title Not Found</h1>
          <Link to="/" className="text-netflix-red hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const isShow = "seasons" in content;

  return (
    <div className="min-h-screen bg-netflix-black">
      {/* Back Button */}
      <div className="fixed top-20 left-4 md:left-16 z-50">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-black/50 p-2"
          asChild
        >
          <Link to="/">
            <ChevronLeft className="w-6 h-6" />
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <div className="relative w-full h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={content.backdrop}
            alt={content.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-4 md:px-16 max-w-3xl">
            {/* Netflix Original Badge */}
            {content.isOriginal && (
              <div className="flex items-center mb-4">
                <div className="text-netflix-red text-2xl font-bold mr-4">N</div>
                <span className="text-white text-sm font-semibold tracking-wider">
                  NETFLIX ORIGINAL {isShow ? "SERIES" : "FILM"}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-white text-4xl md:text-7xl font-bold mb-6 leading-tight">
              {content.title}
            </h1>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4 mb-8">
              <Button
                size="lg"
                className="bg-white hover:bg-gray-200 text-black font-semibold px-8 py-3 rounded"
                asChild
              >
                <Link to={`/watch/${content.id}`}>
                  <Play className="w-6 h-6 mr-2 fill-current" />
                  Play
                </Link>
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className={`border-gray-400 hover:border-white text-white font-semibold px-8 py-3 rounded ${
                  isInMyList ? "bg-gray-600" : ""
                }`}
                onClick={() => setIsInMyList(!isInMyList)}
              >
                <Plus className="w-6 h-6 mr-2" />
                {isInMyList ? "Remove from My List" : "My List"}
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-gray-400 hover:border-white text-white rounded-full p-3"
              >
                <ThumbsUp className="w-6 h-6" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-gray-400 hover:border-white text-white rounded-full p-3"
              >
                <ThumbsDown className="w-6 h-6" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-gray-400 hover:border-white text-white rounded-full p-3"
              >
                <Share className="w-6 h-6" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-gray-400 hover:border-white text-white rounded-full p-3"
              >
                <Download className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="relative bg-netflix-black px-4 md:px-16 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6 text-white">
              <span className="text-green-500 font-semibold text-lg">98% Match</span>
              <span className="border border-gray-400 px-2 py-1 text-sm">{content.rating}</span>
              <span className="text-lg">{content.year}</span>
              <span className="text-lg">
                {isShow 
                  ? `${content.seasons} Season${content.seasons > 1 ? "s" : ""}`
                  : content.duration
                }
              </span>
              <span className="border border-gray-400 px-2 py-1 text-sm">HD</span>
            </div>

            <p className="text-white text-lg leading-relaxed mb-8">
              {content.description}
            </p>

            {/* Cast and Crew */}
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="text-gray-400">Cast: </span>
                <span>Sandra Bullock, Trevante Rhodes, John Malkovich, Sarah Paulson</span>
              </div>
              <div>
                <span className="text-gray-400">Genres: </span>
                <span>{content.genres.join(", ")}</span>
              </div>
              <div>
                <span className="text-gray-400">This {isShow ? "show" : "movie"} is: </span>
                <span>Suspenseful, Dark, Emotional</span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Episodes (for TV shows) */}
            {isShow && (
              <div>
                <h3 className="text-white text-xl font-semibold mb-4">Episodes</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((episode) => (
                    <div key={episode} className="flex space-x-4 group cursor-pointer">
                      <div className="relative w-32 h-18 bg-gray-700 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={`https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=100&fit=crop&q=80&auto=format&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&episode=${episode}`}
                          alt={`Episode ${episode}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-6 h-6 text-white fill-current" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-semibold truncate">
                          {episode}. Episode {episode}
                        </h4>
                        <p className="text-gray-400 text-sm mt-1">
                          Episode description goes here...
                        </p>
                        <span className="text-gray-500 text-xs">45m</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* More Like This */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">More Like This</h3>
              <div className="grid grid-cols-2 gap-2">
                {trendingNow.slice(0, 4).map((item) => (
                  <Link key={item.id} to={`/title/${item.id}`} className="group">
                    <div className="relative aspect-video bg-gray-700 rounded overflow-hidden">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-6 h-6 text-white fill-current" />
                      </div>
                    </div>
                    <h4 className="text-white text-sm font-semibold mt-2 truncate">
                      {item.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More Content */}
      <div className="bg-netflix-black">
        <ContentRow
          title="More Like This"
          content={trendingNow}
        />
      </div>
    </div>
  );
}
