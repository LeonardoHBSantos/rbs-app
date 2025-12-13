export type UserRole = "admin" | "editor" | "user";

export type DbProfile = {
  id: string;
  cpf: string | null;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
};

export type DbEditorPermission = {
  id: number;
  user_id: string;
  can_edit_app_settings: boolean;
  can_edit_news: boolean;
  can_edit_lives: boolean;
  can_edit_raffles: boolean;
  can_edit_ads: boolean;
  can_edit_team: boolean;
  can_edit_schedule: boolean;
  created_at: string;
  updated_at: string;
};

export type DbAppSettings = {
  id: number;
  radio_stream_url: string | null;
  logo_url: string | null;
  mission_statement: string | null;
  stat_years: string | null;
  stat_awards: string | null;
  stat_on_air: string | null;
  contact_address: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  social_instagram: string | null;
  social_facebook: string | null;
  social_twitter: string | null;
  created_at: string;
  updated_at: string;
};

export type DbCategory = {
  id: number;
  label: string;
  color: string;
  created_at: string;
  updated_at: string;
};

export type DbNewsArticle = {
  id: number;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  author_id: string | null; 
  author_name_fallback: string | null;
  category_id: number | null;
  content: string | null;
  created_at: string;
  updated_at: string;
};

export type LiveStatus = "upcoming" | "past" | "live";

export type DbLive = {
  id: number;
  title: string;
  host: string | null;
  image_url: string | null;
  youtube_url: string;
  status: LiveStatus;
  scheduled_at: string;
  created_at: string;
  updated_at: string;
};

export type RaffleStatus = "active" | "finished";

export type DbRaffle = {
  id: number;
  title: string;
  description: string | null;
  image_url: string | null;
  end_date: string | null;
  status: RaffleStatus;
  winner_id: string | null;
  winner_name_fallback: string | null;
  created_at: string;
  updated_at: string;
};


export type DbRaffleEntry = {
  id: number;
  raffle_id: number; 
  user_id: string;
  created_at: string;
  updated_at: string;
};

export type DbTeamMember = {
  id: number;
  name: string;
  role: string;
  slug: string | null;
  birth_date: string | null;
  favorite_music: string | null;
  biography: string | null;
  programs: string[] | null;
  schedule_info: string | null;
  social_instagram: string | null;
  audio_clip_url: string | null;
  quote: string | null;
  image_url: string | null;
  display_order: number | null;
  created_at: string;
  updated_at: string;
};

export type DbProgramSchedule = {
  id: number;
  program_name: string;
  host_name: string | null;
  image_url: string | null;
  day_of_week: number;
  start_time: string;
  end_time: string;
  created_at: string;
  updated_at: string;
};