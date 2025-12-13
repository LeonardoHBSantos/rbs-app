import { LiveStatus, RaffleStatus, UserRole } from "./database";

export type UserProfile = {
  fullName: string | null;
  avatarUrl: string | null;
  role: UserRole | null;
};

export type Program = {
  id: number;
  programName: string | null;
  hostName: string | null;
  imageUrl: string | null;
  startTime: string;
  endTime: string;
};

export type RadioInfo = {
  id: number;
  radioStreamUrl: string | null;
  logoUrl: string | null;
  missionStatement: string | null;
  statYears: string | null;
  statAwards: string | null;
  statOnAir: string | null;
  contactAddress: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  socialInstagram: string | null;
  socialFacebook: string | null;
  socialTwitter: string | null;
};

export type Category = {
  id: number;
  label: string;
  color: string;
};

export type News = {
  id: number;
  title: string;
  excerpt: string | null;
  imageUrl: string | null;
  authorNameFallback: string | null;
  createdAt: string;
  category: {
    label: string;
    color: string;
  };
};

export type Article = {
  id: number;
  title: string;
  excerpt: string | null;
  imageUrl: string | null;
  authorNameFallback: string | null;
  createdAt: string;
  content: string | null;
  category: Category
};

export type ScheduledLive = {
  id: number;
  title: string;
  host: string | null;
  imageUrl: string | null;
  youtubeUrl: string;
  status: LiveStatus;
  scheduledAt: string;
};

export type Live = {
  id: number;
  title: string;
  hostName: string | null;
  thumbnailUrl: string | null;
  youtubeUrl: string;
  status: "live" | "scheduled" | "ended";
  scheduledFor: string;
};

export type LiveProgram = {
  title: string;
  host: string | null;
  imageUrl: string | null;
  youtubeUrl: string;
  status: LiveStatus;
};

export type Raffle = {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string | null;
  endDate: string | null;
  status: RaffleStatus;
  winnerId: string | null;
  winnerNameFallback: string | null;
};

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  slug: string | null;
  birthDate: string | null;
  favoriteMusic: string | null;
  biography: string | null;
  programs: string[] | null;
  scheduleInfo: string | null;
  socialInstagram: string | null;
  audioClipUrl: string | null;
  imageUrl: string | null;
  displayOrder: number | null;
  quote: string;
};

export type HostProfile = {
  name: string | null;
  imageUrl: string | null;
  birthDate: string | null;
  favoriteMusic: string | null;
  biography: string | null;
  programs: string[] | null;
  scheduleInfo: string | null;
  socialInstagram: string | null;
  audioClipUrl: string | null;
  quote: string | null;
};