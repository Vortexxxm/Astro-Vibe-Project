export interface Team {
  id: string;
  name: string;
  logo_url: string;
  captain: string;
  members: string[];
  contact_email: string;
  contact_phone: string;
  created_at: string;
  updated_at: string;
}

export interface Tournament {
  id: string;
  name: string;
  description: string;
  format: string;
  prize_pool: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  start_date: string;
  end_date: string;
  rules: string;
  max_teams: number;
  registered_teams: number;
  banner_url: string;
  created_at: string;
  updated_at: string;
}

export interface Match {
  id: string;
  tournament_id: string;
  team1_id: string;
  team2_id: string;
  team1_score: number;
  team2_score: number;
  winner_id: string | null;
  match_date: string;
  status: 'scheduled' | 'live' | 'completed';
  round: string;
  created_at: string;
  updated_at: string;
}

export interface Leaderboard {
  id: string;
  team_id: string;
  rank: number;
  points: number;
  wins: number;
  losses: number;
  kills: number;
  deaths: number;
  last_match_date: string;
  updated_at: string;
}

export interface TeamWithStats extends Team {
  leaderboard?: Leaderboard;
}

export interface MatchWithTeams extends Match {
  team1?: Team;
  team2?: Team;
  tournament?: Tournament;
}
