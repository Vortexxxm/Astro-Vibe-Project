import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Tournaments', path: '/tournaments' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'Teams', path: '/teams' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-oman-black/95 backdrop-blur-lg border-b border-oman-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-oman-gold rounded-lg flex items-center justify-center box-glow-hover">
              <span className="text-2xl font-orbitron font-bold text-oman-black">OE</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-orbitron font-bold text-oman-gold gold-glow">
                OMAN E-SPORTS
              </h1>
              <p className="text-xs text-oman-beige">Official Free Fire League</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive(link.path)
                    ? 'text-oman-gold bg-oman-gold/10 gold-glow'
                    : 'text-oman-beige hover:text-oman-gold hover:bg-oman-gold/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link to="/admin" className="hidden md:block">
              <Button className="bg-oman-gold hover:bg-oman-gold-light text-oman-black font-semibold">
                Admin
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-oman-gold p-2 hover:bg-oman-gold/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-oman-gold/20 animate-slide-down">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg font-medium transition-all ${
                    isActive(link.path)
                      ? 'text-oman-gold bg-oman-gold/10 gold-glow'
                      : 'text-oman-beige hover:text-oman-gold hover:bg-oman-gold/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-center bg-oman-gold hover:bg-oman-gold-light text-oman-black font-semibold rounded-lg transition-colors"
              >
                Admin Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
