import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Plus, Check, ThumbsUp, ChevronDown } from "lucide-react";
import { Button } from "./button";
import { Content } from "@shared/netflix-data";
import { useAuth } from "@/contexts/AuthContext";

interface ContentCardProps {
  content: Content;
  size?: "small" | "medium" | "large";
}

export function ContentCard({ content, size = "medium" }: ContentCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { currentProfile, addToMyList, removeFromMyList } = useAuth();

  const isInMyList = currentProfile?.myList.includes(content.id) || false;

  const handleMyListToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInMyList) {
      removeFromMyList(content.id);
    } else {
      addToMyList(content.id);
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "w-40 h-24";
      case "large":
        return "w-80 h-48";
      default:
        return "w-64 h-36";
    }
  };

  const getHoverScale = () => {
    switch (size) {
      case "small":
        return "hover:scale-110";
      case "large":
        return "hover:scale-105";
      default:
        return "hover:scale-110";
    }
  };

  const isShow = "seasons" in content;
  const duration = isShow ? `${content.seasons} Season${content.seasons > 1 ? "s" : ""}` : content.duration;

  return (
    <div
      className={`relative group cursor-pointer transition-all duration-300 ${getSizeClasses()} ${getHoverScale()}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ zIndex: isHovered ? 60 : 1 }}
    >
      {/* Main Image */}
      <div className="relative w-full h-full rounded-md overflow-hidden">
        {!imageError ? (
          <img
            src={content.thumbnail}
            alt={content.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center p-4">
              <div className="text-muted-foreground text-sm font-medium">{content.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{content.genres.join(" • ")}</div>
            </div>
          </div>
        )}

        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Play button overlay (visible on hover) */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <Button
              size="sm"
              className="bg-white/90 hover:bg-white text-black rounded-full p-2"
            >
              <Play className="w-4 h-4 fill-current" />
            </Button>
          </div>
        )}
      </div>

      {/* Expanded card on hover */}
      {isHovered && (
        <div className="absolute top-0 left-0 right-0 bg-card rounded-md shadow-2xl border border-border p-4 z-50 transform -translate-y-4 w-80 min-h-96">
          {/* Preview image */}
          <div className="relative w-full h-40 mb-4 rounded overflow-hidden">
            <img
              src={content.backdrop || content.thumbnail}
              alt={content.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.style.background = 'var(--muted)';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                className="bg-white hover:bg-gray-200 text-black rounded-full p-2"
                asChild
              >
                <Link to={`/watch/${content.id}`}>
                  <Play className="w-4 h-4 fill-current" />
                </Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-gray-400 hover:border-white text-white rounded-full p-2"
                onClick={handleMyListToggle}
                title={isInMyList ? "Remove from My List" : "Add to My List"}
              >
                {isInMyList ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-gray-400 hover:border-white text-white rounded-full p-2"
              >
                <ThumbsUp className="w-4 h-4" />
              </Button>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="border-gray-400 hover:border-white text-white rounded-full p-2"
              asChild
            >
              <Link to={`/title/${content.id}`}>
                <ChevronDown className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Content info */}
          <div className="text-card-foreground text-sm space-y-2">
            <h3 className="font-semibold text-base truncate">{content.title}</h3>

            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span className="text-green-500 font-semibold">98% Match</span>
              <span className="border border-muted px-1">{content.rating}</span>
              <span>{duration}</span>
            </div>

            <div className="flex flex-wrap gap-1">
              {content.genres.slice(0, 3).map((genre, index) => (
                <span key={index} className="text-xs text-muted-foreground">
                  {genre}
                  {index < Math.min(content.genres.length, 3) - 1 && " •"}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Specialized card for Netflix Originals banner
export function OriginalCard({ content }: { content: Content }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <Link to={`/title/${content.id}`} className="block group">
      <div className="relative w-48 h-72 rounded-md overflow-hidden transition-transform duration-300 hover:scale-105">
        {!imageError ? (
          <img
            src={content.thumbnail}
            alt={content.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center p-4">
              <div className="text-muted-foreground text-sm font-medium">{content.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{content.genres.join(" • ")}</div>
            </div>
          </div>
        )}

        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        
        {/* Netflix Original badge */}
        {content.isOriginal && (
          <div className="absolute top-0 left-0 w-full">
            <div className="bg-netflix-red text-white text-xs font-bold py-1 px-2">
              PRIME
            </div>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-foreground font-semibold text-sm truncate">{content.title}</h3>
        </div>
        
        {/* Play overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="sm"
            className="bg-white/90 hover:bg-white text-black rounded-full p-3"
          >
            <Play className="w-6 h-6 fill-current" />
          </Button>
        </div>
      </div>
    </Link>
  );
}
