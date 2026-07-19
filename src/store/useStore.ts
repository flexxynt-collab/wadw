import { create } from 'zustand';
import { User as FirebaseUser } from 'firebase/auth';

export type SocialLink = {
  platform: string;
  url: string;
};

export type ProfileLink = {
  id: string;
  title: string;
  url: string;
  isActive: boolean;
};

export type PlaylistItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  bannerUrl: string;
  backgroundUrl: string;
  theme: string;
  glowIntensity: string;
  links: ProfileLink[];
  socials: SocialLink[];
  musicUrl: string;
  playlist: PlaylistItem[];
  loopMusic: boolean;
};

interface AppState {
  user: FirebaseUser | null;
  profile: ProfileData | null;
  isLoading: boolean;
  setUser: (user: FirebaseUser | null) => void;
  setProfile: (profile: ProfileData | null) => void;
  setLoading: (isLoading: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  profile: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setLoading: (isLoading) => set({ isLoading }),
}));

