// Re-export types and data from expanded database
export type {
  Movie,
  TVShow,
  Content
} from './expanded-netflix-data';

// Export featured content and categories from expanded database
export {
  featuredContent,
  trendingNow,
  netflixOriginals,
  actionMovies,
  comedyMovies,
  horrorMovies,
  sciFiMovies,
  internationalContent,
  documentaries,
  kidsAndFamily,
  expandedCategories as categories,
  allContent
} from './expanded-netflix-data';
