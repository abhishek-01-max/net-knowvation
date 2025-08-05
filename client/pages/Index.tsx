import React from "react";
import { HeroBanner } from "@/components/ui/hero-banner";
import { ContentRow, FeaturedRow } from "@/components/ui/content-row";
import { featuredContent, categories } from "@shared/netflix-data";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <HeroBanner content={featuredContent} />

      {/* Content Rows */}
      <div className="relative -mt-32 z-10">
        {categories.map((category) => {
          if (category.id === "trending") {
            return (
              <FeaturedRow
                key={category.id}
                title={category.title}
                content={category.content}
              />
            );
          }

          return (
            <ContentRow
              key={category.id}
              title={category.title}
              content={category.content}
              variant={category.id === "originals" ? "originals" : "default"}
            />
          );
        })}
      </div>

      {/* Footer spacing */}
      <div className="h-20" />
    </div>
  );
}
