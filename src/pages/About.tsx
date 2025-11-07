import Layout from '@/components/Layout';
import { Target, Eye, Award, Users, Trophy, Zap } from 'lucide-react';

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-oman-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-oman-gold gold-glow-strong mb-6">
              About Us
            </h1>
            <p className="text-xl text-oman-beige leading-relaxed">
              Building Oman's Premier Esports Community
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="esports-card p-8 animate-slide-up">
              <Target className="w-16 h-16 text-oman-gold mb-6" />
              <h2 className="text-3xl font-orbitron font-bold text-oman-gold mb-4">Our Mission</h2>
              <p className="text-foreground/80 leading-relaxed">
                To establish and maintain the highest standard of competitive Free Fire gaming in Oman, providing a professional platform where talented gamers can showcase their skills, compete fairly, and achieve recognition both nationally and internationally.
              </p>
            </div>
            <div className="esports-card p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <Eye className="w-16 h-16 text-oman-gold mb-6" />
              <h2 className="text-3xl font-orbitron font-bold text-oman-gold mb-4">Our Vision</h2>
              <p className="text-foreground/80 leading-relaxed">
                To position Oman as a leading force in the Middle Eastern esports scene, fostering a vibrant gaming community that inspires the next generation of professional gamers and contributes to the growth of the digital entertainment industry in Oman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-oman-black-light">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow text-center mb-16">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="esports-card p-6 text-center">
              <Trophy className="w-12 h-12 text-oman-gold mx-auto mb-4" />
              <h3 className="text-xl font-orbitron font-bold text-oman-gold mb-3">
                Professional Tournaments
              </h3>
              <p className="text-foreground/80">
                Regularly organized tournaments with substantial prize pools, professional broadcasting, and fair competition rules.
              </p>
            </div>
            <div className="esports-card p-6 text-center">
              <Users className="w-12 h-12 text-oman-gold mx-auto mb-4" />
              <h3 className="text-xl font-orbitron font-bold text-oman-gold mb-3">
                Team Management
              </h3>
              <p className="text-foreground/80">
                Complete team registration system, player profiles, and performance tracking for all participating teams.
              </p>
            </div>
            <div className="esports-card p-6 text-center">
              <Award className="w-12 h-12 text-oman-gold mx-auto mb-4" />
              <h3 className="text-xl font-orbitron font-bold text-oman-gold mb-3">
                Rankings & Stats
              </h3>
              <p className="text-foreground/80">
                Real-time leaderboards, detailed statistics, and comprehensive performance analytics for all players and teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow text-center mb-16">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="esports-card p-6">
              <Zap className="w-10 h-10 text-oman-gold mb-3" />
              <h3 className="text-lg font-orbitron font-bold text-oman-gold mb-2">Excellence</h3>
              <p className="text-foreground/80 text-sm">
                We strive for the highest standards in every tournament and event we organize.
              </p>
            </div>
            <div className="esports-card p-6">
              <Users className="w-10 h-10 text-oman-gold mb-3" />
              <h3 className="text-lg font-orbitron font-bold text-oman-gold mb-2">Community</h3>
              <p className="text-foreground/80 text-sm">
                Building a supportive and inclusive gaming community is at the heart of everything we do.
              </p>
            </div>
            <div className="esports-card p-6">
              <Trophy className="w-10 h-10 text-oman-gold mb-3" />
              <h3 className="text-lg font-orbitron font-bold text-oman-gold mb-2">Fair Play</h3>
              <p className="text-foreground/80 text-sm">
                We maintain strict anti-cheat policies and ensure fair competition for all participants.
              </p>
            </div>
            <div className="esports-card p-6">
              <Award className="w-10 h-10 text-oman-gold mb-3" />
              <h3 className="text-lg font-orbitron font-bold text-oman-gold mb-2">Recognition</h3>
              <p className="text-foreground/80 text-sm">
                We celebrate and reward talent, dedication, and sportsmanship in our community.
              </p>
            </div>
            <div className="esports-card p-6">
              <Target className="w-10 h-10 text-oman-gold mb-3" />
              <h3 className="text-lg font-orbitron font-bold text-oman-gold mb-2">Innovation</h3>
              <p className="text-foreground/80 text-sm">
                We continuously improve our platform and adopt new technologies to enhance the gaming experience.
              </p>
            </div>
            <div className="esports-card p-6">
              <Eye className="w-10 h-10 text-oman-gold mb-3" />
              <h3 className="text-lg font-orbitron font-bold text-oman-gold mb-2">Transparency</h3>
              <p className="text-foreground/80 text-sm">
                We operate with complete transparency in rules, rankings, and tournament management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-oman-black-light">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow text-center mb-16">
            Our Achievements
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="esports-card p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-oman-gold rounded-lg flex items-center justify-center flex-shrink-0">
                <Trophy className="text-oman-black" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-orbitron font-bold text-oman-gold mb-2">
                  50+ Successful Tournaments
                </h3>
                <p className="text-foreground/80">
                  Organized and executed over 50 professional Free Fire tournaments with thousands of participants.
                </p>
              </div>
            </div>
            <div className="esports-card p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-oman-gold rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="text-oman-black" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-orbitron font-bold text-oman-gold mb-2">
                  200+ Registered Teams
                </h3>
                <p className="text-foreground/80">
                  Built a thriving community with over 200 registered teams and 1000+ active players.
                </p>
              </div>
            </div>
            <div className="esports-card p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-oman-gold rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="text-oman-black" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-orbitron font-bold text-oman-gold mb-2">
                  50,000+ OMR Distributed
                </h3>
                <p className="text-foreground/80">
                  Awarded over 50,000 OMR in prize money to talented teams and players across Oman.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow text-center mb-8">
            Our Partners
          </h2>
          <p className="text-center text-foreground/80 mb-12 max-w-2xl mx-auto">
            We collaborate with leading brands and organizations to bring the best esports experience to Oman.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="esports-card p-6 flex items-center justify-center h-32">
                <span className="text-oman-gold/50 font-orbitron font-bold">Partner {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
