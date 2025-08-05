import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { 
  User, 
  AuthState, 
  AuthContextType, 
  LoginCredentials, 
  RegisterCredentials,
  UserProfile,
  WatchHistoryItem,
  UserPreferences
} from '@shared/auth-types';

// Mock user data for demo purposes
const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'demo@netflix.com',
    name: 'Demo User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
    profileType: 'adult',
    preferences: {
      language: 'English',
      maturityRating: 'R',
      autoplay: true,
      subtitles: false,
      audioDescription: false,
      theme: 'dark',
      notifications: {
        email: true,
        push: true,
        newReleases: true,
        recommendations: true,
      }
    },
    myList: ['stranger-things-4', 'squid-game', 'extraction-2'],
    watchHistory: [
      {
        contentId: 'wednesday-addams',
        watchedAt: new Date('2023-12-01'),
        progress: 75,
        completed: false
      },
      {
        contentId: 'glass-onion',
        watchedAt: new Date('2023-11-28'),
        progress: 100,
        completed: true
      }
    ],
    createdAt: new Date('2023-01-01')
  }
];

const mockProfiles: UserProfile[] = [
  {
    id: 'profile-1',
    name: 'John',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
    isKids: false,
    maturityRating: 'R',
    myList: ['stranger-things-4', 'squid-game', 'extraction-2'],
    watchHistory: []
  },
  {
    id: 'profile-2',
    name: 'Sarah',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&auto=format',
    isKids: false,
    maturityRating: 'PG-13',
    myList: ['wednesday-addams', 'the-crown-s6'],
    watchHistory: []
  },
  {
    id: 'profile-3',
    name: 'Kids',
    avatar: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=100&h=100&fit=crop&auto=format',
    isKids: true,
    maturityRating: 'PG',
    myList: ['klaus', 'the-willoughbys'],
    watchHistory: []
  }
];

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; profiles: UserProfile[] } }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'SWITCH_PROFILE'; payload: UserProfile }
  | { type: 'ADD_PROFILE'; payload: UserProfile }
  | { type: 'UPDATE_PROFILE'; payload: { profileId: string; updates: Partial<UserProfile> } }
  | { type: 'ADD_TO_LIST'; payload: string }
  | { type: 'REMOVE_FROM_LIST'; payload: string }
  | { type: 'UPDATE_WATCH_PROGRESS'; payload: { contentId: string; progress: number } }
  | { type: 'UPDATE_PREFERENCES'; payload: Partial<UserPreferences> };

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  profiles: [],
  currentProfile: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        profiles: action.payload.profiles,
        currentProfile: action.payload.profiles[0] || null,
      };
    
    case 'LOGIN_FAILURE':
      return { ...state, isLoading: false };
    
    case 'LOGOUT':
      return initialState;
    
    case 'SWITCH_PROFILE':
      return { ...state, currentProfile: action.payload };

    case 'ADD_PROFILE':
      return {
        ...state,
        profiles: [...state.profiles, action.payload],
      };

    case 'UPDATE_PROFILE':
      return {
        ...state,
        profiles: state.profiles.map(profile =>
          profile.id === action.payload.profileId
            ? { ...profile, ...action.payload.updates }
            : profile
        ),
        currentProfile: state.currentProfile?.id === action.payload.profileId
          ? { ...state.currentProfile, ...action.payload.updates }
          : state.currentProfile,
      };
    
    case 'ADD_TO_LIST':
      if (!state.currentProfile) return state;
      return {
        ...state,
        currentProfile: {
          ...state.currentProfile,
          myList: [...state.currentProfile.myList, action.payload],
        },
        profiles: state.profiles.map(profile =>
          profile.id === state.currentProfile!.id
            ? { ...profile, myList: [...profile.myList, action.payload] }
            : profile
        ),
      };
    
    case 'REMOVE_FROM_LIST':
      if (!state.currentProfile) return state;
      return {
        ...state,
        currentProfile: {
          ...state.currentProfile,
          myList: state.currentProfile.myList.filter(id => id !== action.payload),
        },
        profiles: state.profiles.map(profile =>
          profile.id === state.currentProfile!.id
            ? { ...profile, myList: profile.myList.filter(id => id !== action.payload) }
            : profile
        ),
      };
    
    case 'UPDATE_WATCH_PROGRESS':
      if (!state.currentProfile) return state;
      const newHistoryItem: WatchHistoryItem = {
        contentId: action.payload.contentId,
        watchedAt: new Date(),
        progress: action.payload.progress,
        completed: action.payload.progress >= 90,
      };
      
      return {
        ...state,
        currentProfile: {
          ...state.currentProfile,
          watchHistory: [
            newHistoryItem,
            ...state.currentProfile.watchHistory.filter(item => item.contentId !== action.payload.contentId),
          ],
        },
      };
    
    case 'UPDATE_PREFERENCES':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          preferences: { ...state.user.preferences, ...action.payload },
        },
      };
    
    default:
      return state;
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user from localStorage on mount
  useEffect(() => {
    const currentSession = localStorage.getItem('netflix-current-session');

    if (currentSession) {
      try {
        const session = JSON.parse(currentSession);
        const savedUser = localStorage.getItem(`netflix-user-${session.userEmail}`);
        const savedProfiles = localStorage.getItem(`netflix-profiles-${session.userEmail}`);
        const savedCurrentProfile = localStorage.getItem(`netflix-current-profile-${session.userEmail}`);

        if (savedUser && savedProfiles) {
          const user = JSON.parse(savedUser);
          const profiles = JSON.parse(savedProfiles);
          const currentProfile = savedCurrentProfile ? JSON.parse(savedCurrentProfile) : profiles[0];

          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: { user, profiles }
          });

          if (currentProfile) {
            dispatch({ type: 'SWITCH_PROFILE', payload: currentProfile });
          }
        }
      } catch (error) {
        console.error('Error loading saved user data:', error);
        // Clear invalid session data
        localStorage.removeItem('netflix-current-session');
      }
    }
  }, []);

  // Save user data to localStorage whenever state changes
  useEffect(() => {
    if (state.user && state.profiles.length > 0) {
      // Use email-specific keys for user data
      localStorage.setItem(`netflix-user-${state.user.email}`, JSON.stringify(state.user));
      localStorage.setItem(`netflix-profiles-${state.user.email}`, JSON.stringify(state.profiles));
      if (state.currentProfile) {
        localStorage.setItem(`netflix-current-profile-${state.user.email}`, JSON.stringify(state.currentProfile));
      }

      // Also store the current session
      localStorage.setItem('netflix-current-session', JSON.stringify({
        userEmail: state.user.email,
        currentProfileId: state.currentProfile?.id
      }));
    }
  }, [state.user, state.profiles, state.currentProfile]);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check localStorage for registered users first
    const storedUsers = localStorage.getItem('netflix-registered-users');
    const registeredUsers = storedUsers ? JSON.parse(storedUsers) : [];

    // Check against registered users first
    const registeredUser = registeredUsers.find((u: any) =>
      u.email === credentials.email && u.password === credentials.password
    );

    if (registeredUser) {
      // Load user data from localStorage
      const userData = localStorage.getItem(`netflix-user-${registeredUser.email}`);
      const profilesData = localStorage.getItem(`netflix-profiles-${registeredUser.email}`);

      if (userData && profilesData) {
        const user = JSON.parse(userData);
        const profiles = JSON.parse(profilesData);

        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user, profiles }
        });
        return true;
      }
    }

    // Fall back to mock users for demo account
    const user = mockUsers.find(u => u.email === credentials.email);
    if (user && credentials.password === 'password') {
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user, profiles: mockProfiles }
      });
      return true;
    }

    dispatch({ type: 'LOGIN_FAILURE' });
    return false;
  };

  const register = async (credentials: RegisterCredentials): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check if user already exists
    const storedUsers = localStorage.getItem('netflix-registered-users');
    const registeredUsers = storedUsers ? JSON.parse(storedUsers) : [];

    // Check if email already exists
    if (registeredUsers.find((u: any) => u.email === credentials.email)) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return false; // Email already exists
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: credentials.email,
      name: credentials.name,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
      profileType: 'adult',
      preferences: {
        language: 'English',
        maturityRating: 'R',
        autoplay: true,
        subtitles: false,
        audioDescription: false,
        theme: 'dark',
        notifications: {
          email: true,
          push: true,
          newReleases: true,
          recommendations: true,
        }
      },
      myList: [],
      watchHistory: [],
      createdAt: new Date()
    };

    const newProfile: UserProfile = {
      id: `profile-${Date.now()}`,
      name: credentials.name,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
      isKids: false,
      maturityRating: 'R',
      myList: [],
      watchHistory: []
    };

    // Store user credentials for login
    const newRegisteredUser = {
      email: credentials.email,
      password: credentials.password,
      name: credentials.name
    };

    registeredUsers.push(newRegisteredUser);
    localStorage.setItem('netflix-registered-users', JSON.stringify(registeredUsers));

    // Store user data
    localStorage.setItem(`netflix-user-${credentials.email}`, JSON.stringify(newUser));
    localStorage.setItem(`netflix-profiles-${credentials.email}`, JSON.stringify([newProfile]));

    dispatch({
      type: 'LOGIN_SUCCESS',
      payload: { user: newUser, profiles: [newProfile] }
    });
    return true;
  };

  const logout = () => {
    // Clear current session
    localStorage.removeItem('netflix-current-session');

    // Note: We don't clear user-specific data so they can log back in
    // localStorage.removeItem(`netflix-user-${state.user?.email}`);
    // localStorage.removeItem(`netflix-profiles-${state.user?.email}`);
    // localStorage.removeItem(`netflix-current-profile-${state.user?.email}`);

    dispatch({ type: 'LOGOUT' });
  };

  const createProfile = (profile: Omit<UserProfile, 'id' | 'myList' | 'watchHistory'>) => {
    const newProfile: UserProfile = {
      ...profile,
      id: `profile-${Date.now()}`,
      myList: [],
      watchHistory: []
    };

    // Add the new profile to the profiles array
    dispatch({
      type: 'ADD_PROFILE',
      payload: newProfile
    });
  };

  const switchProfile = (profileId: string) => {
    const profile = state.profiles.find(p => p.id === profileId);
    if (profile) {
      dispatch({ type: 'SWITCH_PROFILE', payload: profile });
    }
  };

  const updateProfile = (profileId: string, updates: Partial<UserProfile>) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: { profileId, updates } });
  };

  const addToMyList = (contentId: string) => {
    dispatch({ type: 'ADD_TO_LIST', payload: contentId });
  };

  const removeFromMyList = (contentId: string) => {
    dispatch({ type: 'REMOVE_FROM_LIST', payload: contentId });
  };

  const updateWatchProgress = (contentId: string, progress: number) => {
    dispatch({ type: 'UPDATE_WATCH_PROGRESS', payload: { contentId, progress } });
  };

  const updatePreferences = (preferences: Partial<UserPreferences>) => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: preferences });
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    createProfile,
    switchProfile,
    updateProfile,
    addToMyList,
    removeFromMyList,
    updateWatchProgress,
    updatePreferences,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
