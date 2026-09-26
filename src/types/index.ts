export type UserRole = 'STUDENT' | 'ORGANIZER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  department: string;
  year: number;
  skills: string[];
  avatar_url?: string;
  student_id?: string;
}

export type HackathonStatus = 'LIVE' | 'UPCOMING' | 'PAST';

export interface HackathonScheduleItem {
  time: string;
  title: string;
  description: string;
}

export interface Hackathon {
  id: string;
  organizer_id: string;
  organizer_name: string;
  organizer_club: string;
  title: string;
  slug: string;
  tagline: string;
  banner_url: string;
  description_md: string;
  min_team_size: number;
  max_team_size: number;
  reg_deadline: string; // ISO date string
  start_datetime: string; // ISO date string
  end_datetime: string; // ISO date string
  venue: string; // e.g. "Computing Lab 4 / Virtual", "Main Auditorium, IAR Campus"
  prize_pool: string; // e.g. "₹1,50,000"
  category: 'AI & ML' | 'Full-Stack & Web3' | 'BioTech & Health' | 'Cybersecurity' | 'Open Innovation';
  tags: string[];
  rules: string[];
  schedule: HackathonScheduleItem[];
  participant_count?: number;
  status?: HackathonStatus;
  mode?: string;
  tracks?: string[];
}

export interface TeamMember {
  user_id: string;
  user_name: string;
  user_email: string;
  role_in_team: string; // e.g. "Frontend Lead", "ML Engineer", "UI Designer"
  role?: string;
  joined_at: string;
  student_id?: string;
}

export interface Team {
  team_id: string;
  hackathon_id: string;
  team_name: string;
  join_code: string; // Format: "IAR" followed by 4 digits, e.g. "IAR4092"
  leader_id: string;
  leader_name: string;
  leader_email: string;
  members: TeamMember[];
  is_complete: boolean;
  status?: 'ELIGIBLE' | 'SUB-CAPACITY' | 'FULL';
  created_at: string;
}

export type MatchmakingType = 'LOOKING_TEAM' | 'LOOKING_MEMBER';

export interface MatchmakingPost {
  post_id: string;
  id?: string;
  hackathon_id: string;
  hackathon_title: string;
  user_id: string;
  user_name: string;
  user_email: string;
  department: string;
  year: number;
  type: MatchmakingType;
  team_id?: string;
  team_name?: string;
  current_count?: number;
  max_count?: number;
  skills: string[];
  bio: string;
  is_resolved: boolean;
  created_at: string;
}

export interface TeamInvite {
  id: string;
  team_id: string;
  team_name: string;
  hackathon_id: string;
  hackathon_title: string;
  sender_id: string;
  sender_name: string;
  invited_by_name?: string;
  recipient_id: string;
  recipient_name: string;
  recipient_email: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
  created_at: string;
}

export interface InAppNotification {
  id: string;
  title: string;
  message: string;
  type: 'INVITE' | 'SYSTEM' | 'SUCCESS' | 'ALERT';
  read: boolean;
  timestamp: string;
  invite_id?: string;
  hackathon_id?: string;
  team_code?: string;
}
