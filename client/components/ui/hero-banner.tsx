import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Info, Volume2, VolumeX } from "lucide-react";
import { Button } from "./button";
import { Content } from "@shared/netflix-data";

interface HeroBannerProps {
  content: Content;
}

export function HeroBanner({ content }: HeroBannerProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isShow = "seasons" in content;

  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={content.backdrop}
          alt={content.title}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-netflix-gray-900 animate-pulse" />
        )}
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="px-4 md:px-16 max-w-2xl">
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
          <h1 className="text-white dark:text-white text-foreground text-4xl md:text-6xl font-bold mb-4 leading-tight">
            {content.title}
          </h1>

          {/* Description */}
          <p className="text-white dark:text-white text-foreground text-lg md:text-xl mb-6 leading-relaxed max-w-xl">
            {content.description}
          </p>

          {/* Metadata */}
          <div className="flex items-center space-x-4 mb-8 text-white dark:text-white text-foreground">
            <span className="text-green-500 font-semibold">98% Match</span>
            <span className="border border-gray-400 px-2 py-1 text-sm">{content.rating}</span>
            <span>{content.year}</span>
            <span>
              {isShow 
                ? `${content.seasons} Season${content.seasons > 1 ? "s" : ""}`
                : content.duration
              }
            </span>
            {content.genres.slice(0, 2).map((genre, index) => (
              <span key={index} className="text-gray-300">
                {genre}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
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
              variant="secondary"
              className="bg-gray-500/70 hover:bg-gray-500/90 text-white font-semibold px-8 py-3 rounded border-0"
              asChild
            >
              <Link to={`/title/${content.id}`}>
                <Info className="w-6 h-6 mr-2" />
                More Info
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Audio Toggle */}
      <div className="absolute bottom-24 right-4 md:right-16">
        <Button
          variant="outline"
          size="sm"
          className="border-gray-400 text-white hover:border-white rounded-full p-3"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? (
            <VolumeX className="w-6 h-6" />
          ) : (
            <Volume2 className="w-6 h-6" />
          )}
        </Button>
      </div>

      {/* Age Rating Badge (bottom left) */}
      <div className="absolute bottom-24 left-4 md:left-16">
        <div className="border border-gray-400 text-white px-3 py-1 text-sm">
          {content.rating}
        </div>
      </div>
    </div>
  );
}

// Mini hero banner for secondary pages
export function MiniHeroBanner({ content }: HeroBannerProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="relative w-full h-64 md:h-80">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={content.backdrop}
          alt={content.title}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-netflix-gray-900 animate-pulse" />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="px-4 md:px-16">
          <h1 className="text-white text-2xl md:text-4xl font-bold mb-2">
            {content.title}
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-md">
            {content.description}
          </p>
        </div>
      </div>
    </div>
  );
}
