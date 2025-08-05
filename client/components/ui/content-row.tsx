import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";
import { ContentCard, OriginalCard } from "./content-card";
import { Content } from "@shared/netflix-data";

interface ContentRowProps {
  title: string;
  content: Content[];
  variant?: "default" | "originals";
}

export function ContentRow({ title, content, variant = "default" }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Check scroll position on mount and content change
  React.useEffect(() => {
    const checkScrollPosition = () => {
      if (!scrollRef.current) return;

      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    };

    checkScrollPosition();

    // Add a small delay to ensure content is rendered
    const timer = setTimeout(checkScrollPosition, 100);
    return () => clearTimeout(timer);
  }, [content]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const scrollAmount = direction === "left" ? -600 : 600;

    container.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });

    // Update arrow visibility after scroll
    setTimeout(() => {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }, 300);
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 5);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
  };

  const CardComponent = variant === "originals" ? OriginalCard : ContentCard;

  return (
    <div className="relative group mb-8">
      {/* Section Title */}
      <h2 className="text-foreground text-xl font-semibold mb-4 px-4 md:px-16">
        {title}
      </h2>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 dark:bg-black/50 bg-white/50 hover:bg-black/70 dark:hover:bg-black/70 hover:bg-white/70 text-white dark:text-white text-black rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
        )}

        {/* Right Arrow */}
        {showRightArrow && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 dark:bg-black/50 bg-white/50 hover:bg-black/70 dark:hover:bg-black/70 hover:bg-white/70 text-white dark:text-white text-black rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        )}

        {/* Content Scrollable Area */}
        <div
          ref={scrollRef}
          className="flex space-x-2 overflow-x-auto scrollbar-hide px-4 md:px-16 pb-4"
          onScroll={handleScroll}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {content.map((item) => (
            <div key={item.id} className="flex-shrink-0">
              <CardComponent content={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Special component for large featured rows
export function FeaturedRow({ title, content }: { title: string; content: Content[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Check scroll position on mount and content change
  React.useEffect(() => {
    const checkScrollPosition = () => {
      if (!scrollRef.current) return;

      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    };

    checkScrollPosition();

    // Add a small delay to ensure content is rendered
    const timer = setTimeout(checkScrollPosition, 100);
    return () => clearTimeout(timer);
  }, [content]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const scrollAmount = direction === "left" ? -800 : 800;

    container.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });

    // Update arrow visibility after scroll
    setTimeout(() => {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }, 300);
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 5);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
  };

  return (
    <div className="relative group mb-12">
      {/* Section Title */}
      <h2 className="text-foreground text-2xl font-bold mb-6 px-4 md:px-16">
        {title}
      </h2>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 dark:bg-black/50 bg-white/50 hover:bg-black/70 dark:hover:bg-black/70 hover:bg-white/70 text-white dark:text-white text-black rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>
        )}

        {/* Right Arrow */}
        {showRightArrow && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 dark:bg-black/50 bg-white/50 hover:bg-black/70 dark:hover:bg-black/70 hover:bg-white/70 text-white dark:text-white text-black rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="w-8 h-8" />
          </Button>
        )}

        {/* Content Scrollable Area */}
        <div
          ref={scrollRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide px-4 md:px-16 pb-6"
          onScroll={handleScroll}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {content.map((item) => (
            <div key={item.id} className="flex-shrink-0">
              <ContentCard content={item} size="large" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
