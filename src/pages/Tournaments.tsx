import { useState } from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Calendar, Users, DollarSign, FileText } from 'lucide-react';

const Tournaments = () => {
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const tournaments = {
    upcoming: [
      {
        id: 1,
        name: 'Oman Free Fire Championship 2025',
        description: 'The biggest Free Fire tournament in Oman with massive prizes and glory!',
        format: 'Battle Royale - Squad',
        prizePool: '5,000 OMR',
        startDate: 'December 1, 2025',
        endDate: 'December 15, 2025',
        maxTeams: 16,
        registeredTeams: 8,
        status: 'Registration Open',
        banner: '/placeholder.svg'
      },
      {
        id: 2,
        name: 'New Year Clash 2026',
        description: 'Start the new year with intense Free Fire competition!',
        format: 'Clash Squad',
        prizePool: '3,500 OMR',
        startDate: 'January 5, 2026',
        endDate: 'January 20, 2026',
        maxTeams: 12,
        registeredTeams: 4,
        status: 'Registration Open',
        banner: '/placeholder.svg'
      }
    ],
    ongoing: [
      {
        id: 3,
        name: 'Winter Clash Tournament',
        description: 'Intense winter competition for the best Free Fire teams in Oman',
        format: 'Clash Squad',
        prizePool: '3,000 OMR',
        startDate: 'November 15, 2025',
        endDate: 'November 30, 2025',
        maxTeams: 12,
        registeredTeams: 12,
        status: 'Live Now',
        banner: '/placeholder.svg'
      }
    ],
    completed: [
      {
        id: 4,
        name: 'Autumn Championship 2025',
        description: 'Epic autumn tournament with amazing competition',
        format: 'Battle Royale - Squad',
        prizePool: '4,000 OMR',
        startDate: 'October 1, 2025',
        endDate: 'October 20, 2025',
        maxTeams: 16,
        registeredTeams: 16,
        status: 'Completed',
        banner: '/placeholder.svg',
        winner: 'Phoenix Legends'
      }
    ]
  };

  const TournamentCard = ({ tournament }: { tournament: any }) => (
    <div className="esports-card p-6 animate-slide-up">
      <div className="relative h-48 rounded-lg overflow-hidden mb-6">
        <img
          src={tournament.banner}
          alt={tournament.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-4 py-2 rounded-full font-bold text-sm ${
            tournament.status === 'Live Now' 
              ? 'bg-red-500 text-white animate-pulse' 
              : tournament.status === 'Registration Open'
              ? 'bg-oman-gold text-oman-black'
              : 'bg-oman-beige text-oman-black'
          }`}>
            {tournament.status}
          </span>
        </div>
      </div>

      <h3 className="text-2xl font-orbitron font-bold text-oman-gold mb-3">
        {tournament.name}
      </h3>
      <p className="text-foreground/80 mb-6">{tournament.description}</p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-3">
          <Trophy className="text-oman-gold flex-shrink-0" size={20} />
          <span className="text-foreground/80">
            Format: <strong className="text-oman-gold">{tournament.format}</strong>
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <DollarSign className="text-oman-gold flex-shrink-0" size={20} />
          <span className="text-foreground/80">
            Prize Pool: <strong className="text-oman-gold">{tournament.prizePool}</strong>
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Calendar className="text-oman-gold flex-shrink-0" size={20} />
          <span className="text-foreground/80">
            {tournament.startDate} - {tournament.endDate}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Users className="text-oman-gold flex-shrink-0" size={20} />
          <span className="text-foreground/80">
            Teams: <strong className="text-oman-gold">{tournament.registeredTeams}/{tournament.maxTeams}</strong>
          </span>
        </div>
        {tournament.winner && (
          <div className="flex items-center space-x-3">
            <Trophy className="text-oman-gold flex-shrink-0" size={20} />
            <span className="text-foreground/80">
              Winner: <strong className="text-oman-gold">{tournament.winner}</strong>
            </span>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Button className="flex-1 bg-oman-gold hover:bg-oman-gold-light text-oman-black font-bold">
          <FileText className="mr-2" size={18} />
          View Details
        </Button>
        {tournament.status === 'Registration Open' && (
          <Button variant="outline" className="flex-1 border-2 border-oman-gold text-oman-gold hover:bg-oman-gold hover:text-oman-black font-bold">
            Register Now
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-oman-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Trophy className="w-20 h-20 text-oman-gold mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-oman-gold gold-glow-strong mb-6">
              Tournaments
            </h1>
            <p className="text-xl text-oman-beige leading-relaxed">
              Compete in professional Free Fire tournaments and win amazing prizes
            </p>
          </div>
        </div>
      </section>

      {/* Tournaments List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-12 bg-oman-black-light border border-oman-gold/20">
              <TabsTrigger 
                value="upcoming" 
                className="data-[state=active]:bg-oman-gold data-[state=active]:text-oman-black font-orbitron font-bold"
              >
                Upcoming
              </TabsTrigger>
              <TabsTrigger 
                value="ongoing"
                className="data-[state=active]:bg-oman-gold data-[state=active]:text-oman-black font-orbitron font-bold"
              >
                Ongoing
              </TabsTrigger>
              <TabsTrigger 
                value="completed"
                className="data-[state=active]:bg-oman-gold data-[state=active]:text-oman-black font-orbitron font-bold"
              >
                Completed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-8">
              {tournaments.upcoming.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </TabsContent>

            <TabsContent value="ongoing" className="space-y-8">
              {tournaments.ongoing.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-8">
              {tournaments.completed.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Rules Section */}
      <section className="py-20 bg-oman-black-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-orbitron font-bold text-oman-gold gold-glow text-center mb-12">
              Tournament Rules
            </h2>
            <div className="esports-card p-8 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-oman-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-oman-black font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-oman-gold mb-1">Fair Play</h3>
                  <p className="text-foreground/80">No cheating, hacking, or use of unauthorized third-party software. Violations result in immediate disqualification.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-oman-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-oman-black font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-oman-gold mb-1">Team Requirements</h3>
                  <p className="text-foreground/80">Teams must have 4 main players and up to 2 substitutes. All players must be registered before the tournament starts.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-oman-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-oman-black font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-oman-gold mb-1">Punctuality</h3>
                  <p className="text-foreground/80">Teams must be ready 15 minutes before match time. Late arrivals may result in match forfeiture.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-oman-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-oman-black font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-oman-gold mb-1">Sportsmanship</h3>
                  <p className="text-foreground/80">Respect all players, officials, and spectators. Toxic behavior or harassment will not be tolerated.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Tournaments;
