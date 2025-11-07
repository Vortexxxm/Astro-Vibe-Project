import { createClient } from '@supabase/supabase-js';
import type { Team, Tournament, Match, Leaderboard, TeamWithStats, MatchWithTeams } from '@/types/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Teams API
export const teamsApi = {
  async getAll(): Promise<Team[]> {
    const { data, error } = await supabase
      .from('teams')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<Team | null> {
    const { data, error } = await supabase
      .from('teams')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getWithStats(): Promise<TeamWithStats[]> {
    const { data, error } = await supabase
      .from('teams')
      .select(`
        *,
        leaderboard (*)
      `)
      .order('name');
    
    if (error) throw error;
    return data || [];
  },

  async create(team: Omit<Team, 'id' | 'created_at' | 'updated_at'>): Promise<Team> {
    const { data, error } = await supabase
      .from('teams')
      .insert(team)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, team: Partial<Team>): Promise<Team> {
    const { data, error } = await supabase
      .from('teams')
      .update(team)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('teams')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};

// Tournaments API
export const tournamentsApi = {
  async getAll(): Promise<Tournament[]> {
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .order('start_date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<Tournament | null> {
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getByStatus(status: 'upcoming' | 'ongoing' | 'completed'): Promise<Tournament[]> {
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .eq('status', status)
      .order('start_date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async create(tournament: Omit<Tournament, 'id' | 'created_at' | 'updated_at'>): Promise<Tournament> {
    const { data, error } = await supabase
      .from('tournaments')
      .insert(tournament)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, tournament: Partial<Tournament>): Promise<Tournament> {
    const { data, error } = await supabase
      .from('tournaments')
      .update(tournament)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('tournaments')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};

// Matches API
export const matchesApi = {
  async getAll(): Promise<MatchWithTeams[]> {
    const { data, error } = await supabase
      .from('matches')
      .select(`
        *,
        team1:team1_id (*),
        team2:team2_id (*),
        tournament:tournament_id (*)
      `)
      .order('match_date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async getByTournament(tournamentId: string): Promise<MatchWithTeams[]> {
    const { data, error } = await supabase
      .from('matches')
      .select(`
        *,
        team1:team1_id (*),
        team2:team2_id (*),
        tournament:tournament_id (*)
      `)
      .eq('tournament_id', tournamentId)
      .order('match_date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async create(match: Omit<Match, 'id' | 'created_at' | 'updated_at'>): Promise<Match> {
    const { data, error } = await supabase
      .from('matches')
      .insert(match)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, match: Partial<Match>): Promise<Match> {
    const { data, error } = await supabase
      .from('matches')
      .update(match)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Leaderboard API
export const leaderboardApi = {
  async getAll(): Promise<(Leaderboard & { team: Team })[]> {
    const { data, error } = await supabase
      .from('leaderboard')
      .select(`
        *,
        team:team_id (*)
      `)
      .order('rank', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async getByTeam(teamId: string): Promise<Leaderboard | null> {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .eq('team_id', teamId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(teamId: string, stats: Partial<Leaderboard>): Promise<Leaderboard> {
    const { data, error } = await supabase
      .from('leaderboard')
      .update(stats)
      .eq('team_id', teamId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  subscribeToChanges(callback: () => void) {
    return supabase
      .channel('leaderboard-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leaderboard' }, callback)
      .subscribe();
  }
};
