import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Award, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const Leaderboard = () => {
  const [leaderboardData] = useState([
    {
      rank: 1,
      prevRank: 2,
      teamName: 'Phoenix Legends',
      logo: '/placeholder.svg',
      points: 2450,
      wins: 18,
      losses: 3,
      kills: 456,
      deaths: 234
    },
    {
      rank: 2,
      prevRank: 1,
      teamName: 'Desert Warriors',
      logo: '/placeholder.svg',
      points: 2380,
      wins: 17,
      losses: 4,
      kills: 432,
      deaths: 245
    },
    {
      rank: 3,
      prevRank: 3,
      teamName: 'Royal Falcons',
      logo: '/placeholder.svg',
      points: 2210,
      wins: 16,
      losses: 5,
      kills: 398,
      deaths: 256
    },
    {
      rank: 4,
      prevRank: 5,
      teamName: 'Thunder Squad',
      logo: '/placeholder.svg',
      points: 2050,
      wins: 15,
      losses: 6,
      kills: 367,
      deaths: 278
    },
    {
      rank: 5,
      prevRank: 4,
      teamName: 'Storm Riders',
      logo: '/placeholder.svg',
      points: 1980,
      wins: 14,
      losses: 7,
      kills: 345,
      deaths: 289
    },
    {
      rank: 6,
      prevRank: 6,
      teamName: 'Shadow Assassins',
      logo: '/placeholder.svg',
      points: 1850,
      wins: 13,
      losses: 8,
      kills: 321,
      deaths: 301
    },
    {
      rank: 7,
      prevRank: 8,
      teamName: 'Fire Dragons',
      logo: '/placeholder.svg',
      points: 1720,
      wins: 12,
      losses: 9,
      kills: 298,
      deaths: 312
    },
    {
      rank: 8,
      prevRank: 7,
      teamName: 'Ice Wolves',
      logo: '/placeholder.svg',
      points: 1650,
      wins: 11,
      losses: 10,
      kills: 276,
      deaths: 324
    }
  ]);

  const getRankChange = (rank: number, prevRank: number) => {
    if (rank < prevRank) {
      return <TrendingUp className="text-green-500" size={20} />;
    } else if (rank > prevRank) {
      return <TrendingDown className="text-red-500" size={20} />;
    }
    return <Minus className="text-gray-500" size={20} />;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center box-glow">
          <span className="text-2xl">🥇</span>
        </div>
      );
    } else if (rank === 2) {
      return (
        <div className="w-12 h-12 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center">
          <span className="text-2xl">🥈</span>
        </div>
      );
    } else if (rank === 3) {
      return (
        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
          <span className="text-2xl">🥉</span>
        </div>
      );
    }
    return (
      <div className="w-12 h-12 bg-oman-gold/20 border-2 border-oman-gold/40 rounded-full flex items-center justify-center">
        <span className="text-xl font-orbitron font-bold text-oman-gold">{rank}</span>
      </div>
    );
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-oman-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Award className="w-20 h-20 text-oman-gold mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-oman-gold gold-glow-strong mb-6">
              Leaderboard
            </h1>
            <p className="text-xl text-oman-beige leading-relaxed">
              Top teams competing in the Oman E-Sports League
            </p>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 bg-oman-black-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="esports-card p-4 text-center">
              <p className="text-oman-beige text-sm mb-1">Total Teams</p>
              <p className="text-3xl font-orbitron font-bold text-oman-gold">200+</p>
            </div>
            <div className="esports-card p-4 text-center">
              <p className="text-oman-beige text-sm mb-1">Active Players</p>
              <p className="text-3xl font-orbitron font-bold text-oman-gold">1000+</p>
            </div>
            <div className="esports-card p-4 text-center">
              <p className="text-oman-beige text-sm mb-1">Matches Played</p>
              <p className="text-3xl font-orbitron font-bold text-oman-gold">500+</p>
            </div>
            <div className="esports-card p-4 text-center">
              <p className="text-oman-beige text-sm mb-1">Total Kills</p>
              <p className="text-3xl font-orbitron font-bold text-oman-gold">25K+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard Table */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Mobile View */}
            <div className="md:hidden space-y-4">
              {leaderboardData.map((team) => (
                <div key={team.rank} className="esports-card p-4">
                  <div className="flex items-center space-x-4 mb-4">
                    {getRankBadge(team.rank)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-orbitron font-bold text-oman-gold">{team.teamName}</h3>
                        {getRankChange(team.rank, team.prevRank)}
                      </div>
                      <p className="text-sm text-foreground/60">Rank #{team.rank}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-foreground/60">Points</p>
                      <p className="font-bold text-oman-gold">{team.points}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60">W/L</p>
                      <p className="font-bold text-oman-gold">{team.wins}/{team.losses}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60">Kills</p>
                      <p className="font-bold text-oman-gold">{team.kills}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60">K/D Ratio</p>
                      <p className="font-bold text-oman-gold">{(team.kills / team.deaths).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop View */}
            <div className="hidden md:block esports-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-oman-gold/20 hover:bg-transparent">
                    <TableHead className="text-oman-gold font-orbitron font-bold">Rank</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold">Change</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold">Team</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold text-right">Points</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold text-right">Wins</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold text-right">Losses</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold text-right">Kills</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold text-right">Deaths</TableHead>
                    <TableHead className="text-oman-gold font-orbitron font-bold text-right">K/D</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboardData.map((team) => (
                    <TableRow 
                      key={team.rank} 
                      className="border-oman-gold/10 hover:bg-oman-gold/5 transition-colors"
                    >
                      <TableCell>
                        <div className="flex items-center justify-center">
                          {getRankBadge(team.rank)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center">
                          {getRankChange(team.rank, team.prevRank)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <img 
                            src={team.logo} 
                            alt={team.teamName}
                            className="w-10 h-10 rounded-full border-2 border-oman-gold/30"
                          />
                          <span className="font-bold text-foreground">{team.teamName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-bold text-oman-gold">{team.points}</TableCell>
                      <TableCell className="text-right text-green-500 font-semibold">{team.wins}</TableCell>
                      <TableCell className="text-right text-red-500 font-semibold">{team.losses}</TableCell>
                      <TableCell className="text-right text-foreground">{team.kills}</TableCell>
                      <TableCell className="text-right text-foreground">{team.deaths}</TableCell>
                      <TableCell className="text-right font-bold text-oman-gold">
                        {(team.kills / team.deaths).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Last Updated */}
            <div className="mt-6 text-center">
              <p className="text-sm text-foreground/60">
                Last updated: {new Date().toLocaleString('en-US', { 
                  dateStyle: 'medium', 
                  timeStyle: 'short' 
                })}
              </p>
              <p className="text-xs text-foreground/40 mt-1">
                Leaderboard updates in real-time after each match
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Leaderboard;
