import React, { useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Volume2, VolumeX, Maximize, Settings, Subtitles, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, trendingNow } from "@shared/netflix-data";

export default function Watch() {
  const { id } = useParams<{ id: string }>();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(3600); // 1 hour in seconds
  const timeoutRef = useRef<NodeJS.Timeout>();

  // Find the content by ID
  const allContent = [...categories.flatMap(cat => cat.content), ...trendingNow];
  const content = allContent.find(item => item.id === id);

  if (!content) {
    return (
      <div className="min-h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-4xl font-bold mb-4">Content Not Found</h1>
          <Link to="/" className="text-netflix-red hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleMouseMove = () => {
    setShowControls(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    setCurrentTime(Math.floor(percent * duration));
  };

  // Simulate video progress
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return duration;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  // Keyboard controls
  React.useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          setIsPlaying(!isPlaying);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setCurrentTime(prev => Math.max(0, prev - 10));
          break;
        case 'ArrowRight':
          e.preventDefault();
          setCurrentTime(prev => Math.min(duration, prev + 10));
          break;
        case 'KeyM':
          e.preventDefault();
          setIsMuted(!isMuted);
          break;
        case 'KeyF':
          e.preventDefault();
          // Fullscreen would go here
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, isMuted, duration]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className="relative w-full h-screen bg-black overflow-hidden cursor-none group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Video Player (placeholder) */}
      <div className="relative w-full h-full">
        <img
          src={content.backdrop}
          alt={content.title}
          className="w-full h-full object-cover"
        />
        
        {/* Play/Pause Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <Button
              size="lg"
              className="bg-white/20 hover:bg-white/30 text-white rounded-full p-8"
              onClick={() => setIsPlaying(true)}
            >
              <Play className="w-12 h-12 fill-current" />
            </Button>
          </div>
        )}
      </div>

      {/* Controls Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 transition-opacity duration-300 ${
        showControls ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* Top Controls */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2"
            asChild
          >
            <Link to={`/title/${content.id}`}>
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back
            </Link>
          </Button>

          <div className="text-white text-center">
            <h1 className="text-xl font-semibold">{content.title}</h1>
            <p className="text-sm text-gray-300">
              {"seasons" in content ? `Season 1: Episode 1` : content.year}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-2"
            >
              <Subtitles className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-2"
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-2"
            >
              <Maximize className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          {/* Progress Bar */}
          <div className="mb-4">
            <div
              className="relative h-1 bg-gray-600 rounded-full cursor-pointer hover:h-2 transition-all"
              onClick={handleProgressClick}
            >
              <div
                className="absolute top-0 left-0 h-full bg-netflix-red rounded-full"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
              <div
                className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-netflix-red rounded-full opacity-0 hover:opacity-100 transition-opacity"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-white text-sm mt-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 p-2"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 fill-current" />
                )}
              </Button>

              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 p-2"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? (
                    <VolumeX className="w-6 h-6" />
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                </Button>
                
                {/* Volume Slider */}
                <div className="w-20 h-1 bg-gray-600 rounded-full relative">
                  <div className="absolute top-0 left-0 h-full bg-white rounded-full w-3/4" />
                </div>
              </div>

              <div className="text-white text-sm">
                <span className="font-semibold">{content.title}</span>
                {"seasons" in content && (
                  <span className="text-gray-300 ml-2">S1:E1</span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 px-4 py-2 text-sm"
              >
                Next Episode
              </Button>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
