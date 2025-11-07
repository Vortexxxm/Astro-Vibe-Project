-- Oman E-Sports League Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Teams Table
CREATE TABLE IF NOT EXISTS teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  logo_url TEXT,
  captain VARCHAR(255) NOT NULL,
  members TEXT[] NOT NULL,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tournaments Table
CREATE TABLE IF NOT EXISTS tournaments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  format VARCHAR(100) NOT NULL,
  prize_pool DECIMAL(10, 2) NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  rules TEXT,
  max_teams INTEGER NOT NULL DEFAULT 16,
  registered_teams INTEGER NOT NULL DEFAULT 0,
  banner_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Matches Table
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  team1_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  team2_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  team1_score INTEGER NOT NULL DEFAULT 0,
  team2_score INTEGER NOT NULL DEFAULT 0,
  winner_id UUID REFERENCES teams(id) ON DELETE SET NULL,
  match_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('scheduled', 'live', 'completed')),
  round VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leaderboard Table
CREATE TABLE IF NOT EXISTS leaderboard (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  team_id UUID NOT NULL UNIQUE REFERENCES teams(id) ON DELETE CASCADE,
  rank INTEGER NOT NULL DEFAULT 0,
  points INTEGER NOT NULL DEFAULT 0,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  kills INTEGER NOT NULL DEFAULT 0,
  deaths INTEGER NOT NULL DEFAULT 0,
  last_match_date TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin Users Table (for authentication)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_teams_name ON teams(name);
CREATE INDEX IF NOT EXISTS idx_tournaments_status ON tournaments(status);
CREATE INDEX IF NOT EXISTS idx_tournaments_start_date ON tournaments(start_date);
CREATE INDEX IF NOT EXISTS idx_matches_tournament_id ON matches(tournament_id);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);
CREATE INDEX IF NOT EXISTS idx_leaderboard_rank ON leaderboard(rank);
CREATE INDEX IF NOT EXISTS idx_leaderboard_points ON leaderboard(points DESC);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers to all tables
CREATE TRIGGER update_teams_updated_at BEFORE UPDATE ON teams
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tournaments_updated_at BEFORE UPDATE ON tournaments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_matches_updated_at BEFORE UPDATE ON matches
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_leaderboard_updated_at BEFORE UPDATE ON leaderboard
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for demonstration
INSERT INTO teams (name, logo_url, captain, members, contact_email, contact_phone) VALUES
  ('Phoenix Legends', '/placeholder.svg', 'Ahmed Al-Balushi', ARRAY['Ahmed Al-Balushi', 'Mohammed Al-Rashdi', 'Khalid Al-Hinai', 'Saif Al-Maamari'], 'phoenix@example.om', '+968 9123 4567'),
  ('Desert Warriors', '/placeholder.svg', 'Youssef Al-Lawati', ARRAY['Youssef Al-Lawati', 'Omar Al-Busaidi', 'Ali Al-Habsi', 'Hassan Al-Farsi'], 'warriors@example.om', '+968 9234 5678'),
  ('Royal Falcons', '/placeholder.svg', 'Tariq Al-Siyabi', ARRAY['Tariq Al-Siyabi', 'Nasser Al-Kindi', 'Rashid Al-Ghafri', 'Hamad Al-Wahaibi'], 'falcons@example.om', '+968 9345 6789'),
  ('Thunder Squad', '/placeholder.svg', 'Majid Al-Abri', ARRAY['Majid Al-Abri', 'Salim Al-Harthy', 'Fahad Al-Azri', 'Waleed Al-Shukaily'], 'thunder@example.om', '+968 9456 7890')
ON CONFLICT (name) DO NOTHING;

INSERT INTO tournaments (name, description, format, prize_pool, status, start_date, end_date, rules, max_teams, registered_teams, banner_url) VALUES
  ('Oman Free Fire Championship 2025', 'The biggest Free Fire tournament in Oman with massive prizes and glory!', 'Battle Royale - Squad', 5000.00, 'upcoming', '2025-12-01 18:00:00+04', '2025-12-15 22:00:00+04', 'Standard Free Fire competitive rules apply. No cheating or hacking allowed.', 16, 8, '/placeholder.svg'),
  ('Winter Clash Tournament', 'Intense winter competition for the best Free Fire teams in Oman', 'Clash Squad', 3000.00, 'ongoing', '2025-11-15 18:00:00+04', '2025-11-30 22:00:00+04', 'Best of 3 matches. Winner takes all.', 12, 12, '/placeholder.svg')
ON CONFLICT DO NOTHING;

INSERT INTO leaderboard (team_id, rank, points, wins, losses, kills, deaths, last_match_date)
SELECT id, 
  ROW_NUMBER() OVER (ORDER BY RANDOM()) as rank,
  (RANDOM() * 1000)::INTEGER as points,
  (RANDOM() * 20)::INTEGER as wins,
  (RANDOM() * 10)::INTEGER as losses,
  (RANDOM() * 500)::INTEGER as kills,
  (RANDOM() * 300)::INTEGER as deaths,
  NOW() - (RANDOM() * INTERVAL '30 days') as last_match_date
FROM teams
ON CONFLICT (team_id) DO NOTHING;
