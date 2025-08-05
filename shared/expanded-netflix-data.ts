export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  backdrop: string;
  year: number;
  rating: string;
  duration: string;
  genres: string[];
  isFeatured?: boolean;
  isOriginal?: boolean;
  cast?: string[];
  director?: string;
  country?: string;
  language?: string;
}

export interface TVShow {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  backdrop: string;
  year: number;
  rating: string;
  seasons: number;
  genres: string[];
  isFeatured?: boolean;
  isOriginal?: boolean;
  cast?: string[];
  creator?: string;
  country?: string;
  language?: string;
}

export type Content = Movie | TVShow;

// Featured content for hero banner
export const featuredContent: Movie = {
  id: "stranger-things-4",
  title: "Stranger Things",
  description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
  thumbnail: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&h=400&fit=crop&auto=format",
  backdrop: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1200&h=600&fit=crop&auto=format",
  year: 2022,
  rating: "TV-14",
  duration: "75m",
  genres: ["Drama", "Fantasy", "Horror"],
  isFeatured: true,
  isOriginal: true,
  cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour"],
  director: "The Duffer Brothers",
  country: "United States",
  language: "English"
};

// Trending Now - Mix of popular content
export const trendingNow: Content[] = [
  {
    id: "wednesday-addams",
    title: "Wednesday",
    description: "Wednesday Addams investigates supernatural mysteries while navigating life at Nevermore Academy.",
    thumbnail: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=1200&h=600&fit=crop&auto=format",
    year: 2022,
    rating: "TV-14",
    seasons: 1,
    genres: ["Comedy", "Family", "Horror"],
    isOriginal: true,
    cast: ["Jenna Ortega", "Emma Myers", "Hunter Doohan"],
    creator: "Alfred Gough",
    country: "United States",
    language: "English"
  },
  {
    id: "squid-game",
    title: "Squid Game",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize.",
    thumbnail: "https://images.unsplash.com/photo-1489599314132-302656931622?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1489599314132-302656931622?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "TV-MA",
    seasons: 2,
    genres: ["Action", "Drama", "Thriller"],
    isOriginal: true,
    cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun"],
    creator: "Hwang Dong-hyuk",
    country: "South Korea",
    language: "Korean"
  },
  {
    id: "monster-dahmer",
    title: "DAHMER – Monster",
    description: "The story of one of America's most notorious serial killers from the perspective of his victims.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=600&fit=crop&auto=format",
    year: 2022,
    rating: "TV-MA",
    seasons: 1,
    genres: ["Biography", "Crime", "Drama"],
    isOriginal: true,
    cast: ["Evan Peters", "Richard Jenkins", "Molly Ringwald"],
    creator: "Ryan Murphy",
    country: "United States",
    language: "English"
  },
  {
    id: "glass-onion",
    title: "Glass Onion: A Knives Out Mystery",
    description: "Detective Benoit Blanc travels to Greece to unravel a mystery involving a tech billionaire and his eccentric crew of friends.",
    thumbnail: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=600&fit=crop&auto=format",
    year: 2022,
    rating: "PG-13",
    duration: "139m",
    genres: ["Comedy", "Crime", "Drama"],
    isOriginal: true,
    cast: ["Daniel Craig", "Edward Norton", "Janelle Monáe"],
    director: "Rian Johnson",
    country: "United States",
    language: "English"
  },
  {
    id: "the-crown-s6",
    title: "The Crown",
    description: "The gripping, decades-spanning inside story of Her Majesty Queen Elizabeth II and the Prime Ministers who shaped Britain's post-war destiny.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop&auto=format",
    year: 2023,
    rating: "TV-MA",
    seasons: 6,
    genres: ["Biography", "Drama", "History"],
    isOriginal: true,
    cast: ["Imelda Staunton", "Jonathan Pryce", "Lesley Manville"],
    creator: "Peter Morgan",
    country: "United Kingdom",
    language: "English"
  },
  {
    id: "extraction-2",
    title: "Extraction 2",
    description: "Back from the brink of death, highly skilled commando Tyler Rake takes on another deadly mission.",
    thumbnail: "https://images.unsplash.com/photo-1616879830327-7d30ee16e1e0?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1616879830327-7d30ee16e1e0?w=1200&h=600&fit=crop&auto=format",
    year: 2023,
    rating: "R",
    duration: "122m",
    genres: ["Action", "Thriller"],
    isOriginal: true,
    cast: ["Chris Hemsworth", "Golshifteh Farahani", "Adam Bessa"],
    director: "Sam Hargrave",
    country: "United States",
    language: "English"
  },
  {
    id: "ginny-georgia-s2",
    title: "Ginny & Georgia",
    description: "Free-spirited Georgia and her two kids, Ginny and Austin, move north in search of a fresh start but find that the road to new beginnings is rocky.",
    thumbnail: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=1200&h=600&fit=crop&auto=format",
    year: 2023,
    rating: "TV-14",
    seasons: 2,
    genres: ["Comedy", "Drama"],
    isOriginal: true,
    cast: ["Brianne Howey", "Antonia Gentry", "Diesel La Torraca"],
    creator: "Sarah Lampert",
    country: "United States",
    language: "English"
  },
  {
    id: "beef-series",
    title: "Beef",
    description: "Two strangers get into a road rage incident that escalates into something much bigger.",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop&auto=format",
    year: 2023,
    rating: "TV-MA",
    seasons: 1,
    genres: ["Comedy", "Drama"],
    isOriginal: true,
    cast: ["Steven Yeun", "Ali Wong", "Joseph Lee"],
    creator: "Lee Sung Jin",
    country: "United States",
    language: "English"
  }
];

// Netflix Originals
export const netflixOriginals: Content[] = [
  {
    id: "house-of-cards",
    title: "House of Cards",
    description: "A Congressman works with his equally conniving wife to exact revenge on the people who betrayed him.",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop&auto=format",
    year: 2013,
    rating: "TV-MA",
    seasons: 6,
    genres: ["Drama", "Political"],
    isOriginal: true,
    cast: ["Kevin Spacey", "Robin Wright", "Michael Kelly"],
    creator: "Beau Willimon",
    country: "United States",
    language: "English"
  },
  {
    id: "narcos",
    title: "Narcos",
    description: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar.",
    thumbnail: "https://images.unsplash.com/photo-1489599314132-302656931622?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1489599314132-302656931622?w=1200&h=600&fit=crop&auto=format",
    year: 2015,
    rating: "TV-MA",
    seasons: 3,
    genres: ["Biography", "Crime", "Drama"],
    isOriginal: true,
    cast: ["Wagner Moura", "Boyd Holbrook", "Pedro Pascal"],
    creator: "Chris Brancato",
    country: "United States",
    language: "English"
  },
  {
    id: "orange-is-new-black",
    title: "Orange Is the New Black",
    description: "A privileged New Yorker ends up in a women's prison when a past crime catches up with her.",
    thumbnail: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=1200&h=600&fit=crop&auto=format",
    year: 2013,
    rating: "TV-MA",
    seasons: 7,
    genres: ["Comedy", "Crime", "Drama"],
    isOriginal: true,
    cast: ["Taylor Schilling", "Kate Mulgrew", "Laura Prepon"],
    creator: "Jenji Kohan",
    country: "United States",
    language: "English"
  },
  {
    id: "dark-series",
    title: "Dark",
    description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=600&fit=crop&auto=format",
    year: 2017,
    rating: "TV-MA",
    seasons: 3,
    genres: ["Crime", "Drama", "Mystery"],
    isOriginal: true,
    cast: ["Louis Hofmann", "Oliver Masucci", "Jördis Triebel"],
    creator: "Baran bo Odar",
    country: "Germany",
    language: "German"
  },
  {
    id: "money-heist",
    title: "Money Heist (La Casa de Papel)",
    description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop&auto=format",
    year: 2017,
    rating: "TV-MA",
    seasons: 5,
    genres: ["Action", "Crime", "Mystery"],
    isOriginal: false,
    cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño"],
    creator: "Álex Pina",
    country: "Spain",
    language: "Spanish"
  },
  {
    id: "witcher-series",
    title: "The Witcher",
    description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    thumbnail: "https://images.unsplash.com/photo-1616879830327-7d30ee16e1e0?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1616879830327-7d30ee16e1e0?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "TV-MA",
    seasons: 3,
    genres: ["Action", "Adventure", "Drama"],
    isOriginal: true,
    cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    creator: "Lauren Schmidt Hissrich",
    country: "United States",
    language: "English"
  }
];

// Action Movies
export const actionMovies: Movie[] = [
  {
    id: "red-notice",
    title: "Red Notice",
    description: "An FBI profiler pursuing the world's most wanted art thief becomes his reluctant partner in crime to catch an elusive crook.",
    thumbnail: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "PG-13",
    duration: "118m",
    genres: ["Action", "Comedy", "Crime"],
    isOriginal: true,
    cast: ["Dwayne Johnson", "Ryan Reynolds", "Gal Gadot"],
    director: "Rawson Marshall Thurber",
    country: "United States",
    language: "English"
  },
  {
    id: "extraction",
    title: "Extraction",
    description: "A black-market mercenary who has nothing to lose is hired to rescue the kidnapped son of an imprisoned international crime lord.",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "R",
    duration: "116m",
    genres: ["Action", "Drama", "Thriller"],
    isOriginal: true,
    cast: ["Chris Hemsworth", "Rudhraksh Jaiswal", "Randeep Hooda"],
    director: "Sam Hargrave",
    country: "United States",
    language: "English"
  },
  {
    id: "6-underground",
    title: "6 Underground",
    description: "Six individuals from all around the globe, each the very best at what they do, have been chosen not only for their skill, but for a unique desire to delete their pasts to change the future.",
    thumbnail: "https://images.unsplash.com/photo-1489599314132-302656931622?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1489599314132-302656931622?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "R",
    duration: "128m",
    genres: ["Action", "Thriller"],
    isOriginal: true,
    cast: ["Ryan Reynolds", "Mélanie Laurent", "Manuel Garcia-Rulfo"],
    director: "Michael Bay",
    country: "United States",
    language: "English"
  },
  {
    id: "old-guard",
    title: "The Old Guard",
    description: "A covert team of immortal mercenaries are suddenly exposed and must now fight to keep their identity a secret.",
    thumbnail: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "R",
    duration: "125m",
    genres: ["Action", "Adventure", "Fantasy"],
    isOriginal: true,
    cast: ["Charlize Theron", "KiKi Layne", "Matthias Schoenaerts"],
    director: "Gina Prince-Bythewood",
    country: "United States",
    language: "English"
  },
  {
    id: "triple-frontier",
    title: "Triple Frontier",
    description: "Struggling to make ends meet, former special ops soldiers reunite for a high-stakes heist.",
    thumbnail: "https://images.unsplash.com/photo-1616879830327-7d30ee16e1e0?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1616879830327-7d30ee16e1e0?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "R",
    duration: "125m",
    genres: ["Action", "Adventure", "Crime"],
    isOriginal: true,
    cast: ["Ben Affleck", "Oscar Isaac", "Charlie Hunnam"],
    director: "J.C. Chandor",
    country: "United States",
    language: "English"
  },
  {
    id: "army-of-dead",
    title: "Army of the Dead",
    description: "Following a zombie outbreak in Las Vegas, a group of mercenaries take the ultimate gamble, venturing into the quarantine zone to pull off the greatest heist ever attempted.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "R",
    duration: "148m",
    genres: ["Action", "Crime", "Horror"],
    isOriginal: true,
    cast: ["Dave Bautista", "Ella Purnell", "Omari Hardwick"],
    director: "Zack Snyder",
    country: "United States",
    language: "English"
  }
];

// Comedy Movies
export const comedyMovies: Movie[] = [
  {
    id: "dont-look-up",
    title: "Don't Look Up",
    description: "Two low-level astronomers must go on a giant media tour to warn mankind of an approaching comet that will destroy planet Earth.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "R",
    duration: "138m",
    genres: ["Comedy", "Drama", "Sci-Fi"],
    isOriginal: true,
    cast: ["Leonardo DiCaprio", "Jennifer Lawrence", "Meryl Streep"],
    director: "Adam McKay",
    country: "United States",
    language: "English"
  },
  {
    id: "murder-mystery",
    title: "Murder Mystery",
    description: "A New York cop and his wife go on a European vacation to reinvigorate the spark in their marriage, but end up getting framed and on the run for the death of an elderly billionaire.",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "PG-13",
    duration: "97m",
    genres: ["Action", "Comedy", "Crime"],
    isOriginal: true,
    cast: ["Adam Sandler", "Jennifer Aniston", "Luke Evans"],
    director: "Kyle Newacheck",
    country: "United States",
    language: "English"
  },
  {
    id: "hubie-halloween",
    title: "Hubie Halloween",
    description: "Despite his devotion to his hometown of Salem, Hubie Dubois is a figure of mockery for kids and adults alike.",
    thumbnail: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "PG-13",
    duration: "102m",
    genres: ["Comedy", "Family", "Horror"],
    isOriginal: true,
    cast: ["Adam Sandler", "Kevin James", "Julie Bowen"],
    director: "Steven Brill",
    country: "United States",
    language: "English"
  },
  {
    id: "the-ridiculous-6",
    title: "The Ridiculous 6",
    description: "An outlaw who was raised by Native Americans discovers that he has five half-brothers; together they go on a mission to find their wayward, deadbeat dad.",
    thumbnail: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=600&fit=crop&auto=format",
    year: 2015,
    rating: "PG-13",
    duration: "119m",
    genres: ["Action", "Comedy", "Western"],
    isOriginal: true,
    cast: ["Adam Sandler", "Terry Crews", "Jorge Garcia"],
    director: "Frank Coraci",
    country: "United States",
    language: "English"
  }
];

// Horror Movies
export const horrorMovies: Movie[] = [
  {
    id: "fear-street-1994",
    title: "Fear Street Part 1: 1994",
    description: "A circle of teenage friends accidentally encounter the ancient evil responsible for a series of brutal murders that have plagued their town for over 300 years.",
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "R",
    duration: "107m",
    genres: ["Horror", "Mystery"],
    isOriginal: true,
    cast: ["Kiana Madeira", "Olivia Scott Welch", "Benjamin Flores Jr."],
    director: "Leigh Janiak",
    country: "United States",
    language: "English"
  },
  {
    id: "his-house",
    title: "His House",
    description: "A refugee couple makes a harrowing escape from war-torn South Sudan, but then they struggle to adjust to their new life in an English town that has an evil lurking beneath the surface.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "R",
    duration: "93m",
    genres: ["Drama", "Horror", "Thriller"],
    isOriginal: true,
    cast: ["Ṣọpẹ́ Dìrísù", "Wunmi Mosaku", "Malaika Wakoli-Abigaba"],
    director: "Remi Weekes",
    country: "United Kingdom",
    language: "English"
  },
  {
    id: "cam",
    title: "Cam",
    description: "Alice, an ambitious camgirl, wakes up one day to discover she's been replaced on her show with an exact replica of herself.",
    thumbnail: "https://images.unsplash.com/photo-1489599314132-302656931622?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1489599314132-302656931622?w=1200&h=600&fit=crop&auto=format",
    year: 2018,
    rating: "R",
    duration: "94m",
    genres: ["Horror", "Mystery", "Thriller"],
    isOriginal: true,
    cast: ["Madeline Brewer", "Patch Darragh", "Melora Walters"],
    director: "Daniel Goldhaber",
    country: "United States",
    language: "English"
  }
];

// Sci-Fi Movies
export const sciFiMovies: Movie[] = [
  {
    id: "i-am-mother",
    title: "I Am Mother",
    description: "A teenage girl is raised underground by a robot mother designed to repopulate the earth following the extinction of humankind.",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "TV-14",
    duration: "113m",
    genres: ["Drama", "Mystery", "Sci-Fi"],
    isOriginal: true,
    cast: ["Clara Rugaard", "Rose Byrne", "Hilary Swank"],
    director: "Grant Sputore",
    country: "Australia",
    language: "English"
  },
  {
    id: "stowaway",
    title: "Stowaway",
    description: "A three-person crew on a mission to Mars faces an impossible choice when an unplanned passenger jeopardizes the lives of everyone on board.",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "TV-MA",
    duration: "116m",
    genres: ["Drama", "Sci-Fi", "Thriller"],
    isOriginal: true,
    cast: ["Anna Kendrick", "Daniel Dae Kim", "Shamier Anderson"],
    director: "Joe Penna",
    country: "Germany",
    language: "English"
  }
];

// International Content
export const internationalContent: Content[] = [
  {
    id: "lupin",
    title: "Lupin",
    description: "Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop&auto=format",
    year: 2021,
    rating: "TV-MA",
    seasons: 3,
    genres: ["Crime", "Drama", "Mystery"],
    isOriginal: true,
    cast: ["Omar Sy", "Ludivine Sagnier", "Clotilde Hesme"],
    creator: "George Kay",
    country: "France",
    language: "French"
  },
  {
    id: "elite",
    title: "Elite",
    description: "When three working-class teens enroll in an exclusive private school in Spain, the clash between them and the wealthy students leads to murder.",
    thumbnail: "https://images.unsplash.com/photo-1489599314132-302656931622?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1489599314132-302656931622?w=1200&h=600&fit=crop&auto=format",
    year: 2018,
    rating: "TV-MA",
    seasons: 6,
    genres: ["Crime", "Drama", "Romance"],
    isOriginal: true,
    cast: ["María Pedraza", "Miguel Herrán", "Ester Expósito"],
    creator: "Carlos Montero",
    country: "Spain",
    language: "Spanish"
  },
  {
    id: "kingdom",
    title: "Kingdom",
    description: "While strange rumors about their ill king grip a kingdom, the crown prince becomes their only hope against a mysterious plague overtaking the land.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "TV-MA",
    seasons: 2,
    genres: ["Action", "Drama", "Horror"],
    isOriginal: true,
    cast: ["Ju Ji-hoon", "Bae Doona", "Ryu Seung-ryong"],
    creator: "Kim Eun-hee",
    country: "South Korea",
    language: "Korean"
  }
];

// Documentaries
export const documentaries: Content[] = [
  {
    id: "our-planet",
    title: "Our Planet",
    description: "Experience our planet's natural beauty and examine how climate change impacts all living creatures in this ambitious documentary of spectacular scope.",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "TV-G",
    seasons: 1,
    genres: ["Documentary"],
    isOriginal: true,
    cast: ["David Attenborough"],
    creator: "Alastair Fothergill",
    country: "United Kingdom",
    language: "English"
  },
  {
    id: "tiger-king",
    title: "Tiger King: Murder, Mayhem and Madness",
    description: "A zoo owner spirals out of control amid a cast of eccentric characters in this true murder-for-hire story from the underworld of big cat breeding.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "TV-MA",
    seasons: 1,
    genres: ["Crime", "Documentary"],
    isOriginal: true,
    cast: ["Joe Exotic", "Carole Baskin", "Doc Antle"],
    creator: "Eric Goode",
    country: "United States",
    language: "English"
  },
  {
    id: "my-octopus-teacher",
    title: "My Octopus Teacher",
    description: "A filmmaker forges an unusual friendship with an octopus living in a South African kelp forest, learning as the animal shares the mysteries of her world.",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "G",
    duration: "85m",
    genres: ["Documentary"],
    isOriginal: true,
    cast: ["Craig Foster"],
    director: "Pippa Ehrlich",
    country: "South Africa",
    language: "English"
  }
];

// Kids & Family Content
export const kidsAndFamily: Content[] = [
  {
    id: "klaus",
    title: "Klaus",
    description: "A simple act of kindness always sparks another, even in a frozen, faraway place. When Smeerensburg's new postman, Jesper, befriends toymaker Klaus, their gifts melt an age-old feud and deliver a sleigh full of holiday traditions.",
    thumbnail: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1594736797933-d0101ba3fe65?w=1200&h=600&fit=crop&auto=format",
    year: 2019,
    rating: "PG",
    duration: "96m",
    genres: ["Animation", "Adventure", "Comedy"],
    isOriginal: true,
    cast: ["Jason Schwartzman", "J.K. Simmons", "Rashida Jones"],
    director: "Sergio Pablos",
    country: "Spain",
    language: "English"
  },
  {
    id: "the-willoughbys",
    title: "The Willoughbys",
    description: "Convinced they'd be better off raising themselves, the Willoughby children hatch a sneaky plan to send their selfish parents on vacation.",
    thumbnail: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=300&h=400&fit=crop&auto=format",
    backdrop: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=1200&h=600&fit=crop&auto=format",
    year: 2020,
    rating: "PG",
    duration: "92m",
    genres: ["Animation", "Adventure", "Comedy"],
    isOriginal: true,
    cast: ["Will Forte", "Maya Rudolph", "Alessia Cara"],
    director: "Kris Pearn",
    country: "Canada",
    language: "English"
  }
];

// All content organized by categories
export const expandedCategories = [
  { id: "trending", title: "Trending Now", content: trendingNow },
  { id: "originals", title: "Netflix Originals", content: netflixOriginals },
  { id: "action", title: "Action Movies", content: actionMovies },
  { id: "comedy", title: "Comedy Movies", content: comedyMovies },
  { id: "horror", title: "Horror Movies", content: horrorMovies },
  { id: "scifi", title: "Sci-Fi Movies", content: sciFiMovies },
  { id: "international", title: "International TV Shows", content: internationalContent },
  { id: "documentaries", title: "Documentaries", content: documentaries },
  { id: "kids", title: "Kids & Family", content: kidsAndFamily },
];

// Export all content as a flat array for search functionality
export const allContent: Content[] = [
  ...trendingNow,
  ...netflixOriginals,
  ...actionMovies,
  ...comedyMovies,
  ...horrorMovies,
  ...sciFiMovies,
  ...internationalContent,
  ...documentaries,
  ...kidsAndFamily,
];
