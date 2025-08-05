import React from "react";
import { ContentRow } from "@/components/ui/content-row";
import { allContent } from "@shared/netflix-data";
import { useAuth } from "@/contexts/AuthContext";

export default function MyList() {
  const { currentProfile } = useAuth();

  // Get user's saved content
  const myList = currentProfile
    ? allContent.filter(content => currentProfile.myList.includes(content.id))
    : [];

  // Get user's recently watched content
  const recentlyWatched = currentProfile
    ? allContent.filter(content =>
        currentProfile.watchHistory.some(history =>
          history.contentId === content.id && !history.completed
        )
      )
    : [];

  // Get completed content for "watch again"
  const watchAgain = currentProfile
    ? allContent.filter(content =>
        currentProfile.watchHistory.some(history =>
          history.contentId === content.id && history.completed
        )
      )
    : [];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="px-4 md:px-16 py-12">
        <h1 className="text-foreground text-4xl font-bold mb-8">
          {currentProfile?.name}'s List
        </h1>

        {myList.length > 0 ? (
          <div className="space-y-8">
            <ContentRow
              title="Your Saved Content"
              content={myList}
            />

            {recentlyWatched.length > 0 && (
              <ContentRow
                title="Continue Watching"
                content={recentlyWatched}
              />
            )}

            {watchAgain.length > 0 && (
              <ContentRow
                title="Watch Again"
                content={watchAgain}
              />
            )}
          </div>
        ) : (
          <div className="text-center py-24">
            <h2 className="text-foreground text-2xl font-semibold mb-4">
              Your list is empty
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Looks like you haven't added anything to your list yet.
            </p>
            <p className="text-muted-foreground text-base">
              Browse content and tap the + icon to add shows and movies to your list.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
