import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Trophy, Users, Award, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';

const OmanHome = () => {
  return (
    <Layout>
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="video-background"
        >
          <source
            src="https://d3h9qea4qy4169.cloudfront.net/OPTIMIZED_V3_EWC_Web_New_Hero_6e84d5cd90_db25218692_6b5dcca377.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-hero-overlay"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="animate-slide-down">
            <div className="w-32 h-32 bg-oman-gold rounded-3xl flex items-center justify-center mx-auto mb-8 box-glow animate-gold-pulse">
              <span className="text-6xl font-orbitron font-bold text-oman-black">OE</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-oman-gold gold-glow-strong mb-6">
              OMAN E-SPORTS LEAGUE
            </h1>
            <p className="text-xl md:text-2xl text-oman-beige mb-4 font-medium">
              Official Free Fire Esports Organization
            </p>
            <p className="text-lg text-oman-beige/80 mb-12 max-w-2xl mx-auto">
              Join the premier esports league in Oman. Compete with the best teams, win amazing prizes, and become a champion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/tournaments">
                <Button size="lg" className="bg-oman-gold hover:bg-oman-gold-light text-oman-black font-bold text-lg px-8 py-6 box-glow-hover">
                  <Trophy className="mr-2" size={24} />
                  View Tournaments
                </Button>
              </Link>
              <Link to="/teams">
                <Button size="lg" variant="outline" className="border-2 border-oman-gold text-oman-gold hover:bg-oman-gold hover:text-oman-black font-bold text-lg px-8 py-6">
                  <Users className="mr-2" size={24} />
                  Register Team
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-oman-gold rounded-full flex justify-center">
            <div className="w-1 h-3 bg-oman-gold rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-20 bg-oman-black-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="esports-card p-8 text-center animate-slide-up">
              <Trophy className="w-16 h-16 text-oman-gold mx-auto mb-4" />
              <h3 className="text-4xl font-orbitron font-bold text-oman-gold mb-2">50+</h3>
              <p className="text-oman-beige">Active Tournaments</p>
            </div>
            <div className="esports-card p-8 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <Users className="w-16 h-16 text-oman-gold mx-auto mb-4" />
              <h3 className="text-4xl font-orbitron font-bold text-oman-gold mb-2">200+</h3>
              <p className="text-oman-beige">Registered Teams</p>
            </div>
            <div className="esports-card p-8 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Award className="w-16 h-16 text-oman-gold mx-auto mb-4" />
              <h3 className="text-4xl font-orbitron font-bold text-oman-gold mb-2">50K+</h3>
              <p className="text-oman-beige">OMR Prize Pool</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow mb-6">
              Welcome to Oman E-Sports League
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-8">
              We are the official Omani Free Fire Esports League, dedicated to promoting competitive gaming and building a thriving esports community in Oman. Our mission is to provide a professional platform for gamers to showcase their skills, compete at the highest level, and represent Oman on the global esports stage.
            </p>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-2 border-oman-gold text-oman-gold hover:bg-oman-gold hover:text-oman-black font-semibold">
                Learn More About Us
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tournament Section */}
      <section className="py-20 bg-oman-black-light">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow text-center mb-12">
            Featured Tournament
          </h2>
          <div className="max-w-4xl mx-auto esports-card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-oman-gold/10 rounded-lg p-4 mb-4 inline-block">
                  <span className="text-oman-gold font-bold">UPCOMING</span>
                </div>
                <h3 className="text-3xl font-orbitron font-bold text-oman-gold mb-4">
                  Oman Free Fire Championship 2025
                </h3>
                <p className="text-foreground/80 mb-6">
                  The biggest Free Fire tournament in Oman with massive prizes and glory! Join the competition and prove you're the best.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <Trophy className="text-oman-gold" size={20} />
                    <span className="text-foreground/80">Prize Pool: <strong className="text-oman-gold">5,000 OMR</strong></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="text-oman-gold" size={20} />
                    <span className="text-foreground/80">Format: <strong className="text-oman-gold">Battle Royale - Squad</strong></span>
                  </div>
                </div>
                <Link to="/tournaments">
                  <Button className="bg-oman-gold hover:bg-oman-gold-light text-oman-black font-bold">
                    View Details & Register
                  </Button>
                </Link>
              </div>
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <img
                  src="/placeholder.svg"
                  alt="Tournament Banner"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-oman-black to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center esports-card p-12">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-oman-gold gold-glow mb-6">
              Ready to Compete?
            </h2>
            <p className="text-lg text-foreground/80 mb-8">
              Join Oman's premier esports league today and start your journey to becoming a champion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/leaderboard">
                <Button size="lg" className="bg-oman-gold hover:bg-oman-gold-light text-oman-black font-bold">
                  <Award className="mr-2" size={20} />
                  View Leaderboard
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-2 border-oman-gold text-oman-gold hover:bg-oman-gold hover:text-oman-black font-bold">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OmanHome;
