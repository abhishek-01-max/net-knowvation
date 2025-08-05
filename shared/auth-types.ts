export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  profileType: 'adult' | 'kids';
  preferences: UserPreferences;
  myList: string[]; // Array of content IDs
  watchHistory: WatchHistoryItem[];
  createdAt: Date;
}

export interface UserPreferences {
  language: string;
  maturityRating: 'G' | 'PG' | 'PG-13' | 'R' | 'TV-MA';
  autoplay: boolean;
  subtitles: boolean;
  audioDescription: boolean;
  theme: 'dark' | 'light';
  notifications: {
    email: boolean;
    push: boolean;
    newReleases: boolean;
    recommendations: boolean;
  };
}

export interface WatchHistoryItem {
  contentId: string;
  watchedAt: Date;
  progress: number; // 0-100 percentage
  completed: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  profiles: UserProfile[];
  currentProfile: UserProfile | null;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  isKids: boolean;
  maturityRating: string;
  myList: string[];
  watchHistory: WatchHistoryItem[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  logout: () => void;
  createProfile: (profile: Omit<UserProfile, 'id' | 'myList' | 'watchHistory'>) => void;
  switchProfile: (profileId: string) => void;
  updateProfile: (profileId: string, updates: Partial<UserProfile>) => void;
  addToMyList: (contentId: string) => void;
  removeFromMyList: (contentId: string) => void;
  updateWatchProgress: (contentId: string, progress: number) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
}
