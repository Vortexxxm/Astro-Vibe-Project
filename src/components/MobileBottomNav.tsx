import { Link, useLocation } from 'react-router-dom';
import { Home, Trophy, Users, Award, Phone } from 'lucide-react';

const MobileBottomNav = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Tournaments', path: '/tournaments', icon: Trophy },
    { name: 'Teams', path: '/teams', icon: Users },
    { name: 'Leaderboard', path: '/leaderboard', icon: Award },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 mobile-nav z-40">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-all ${
                active
                  ? 'text-oman-gold'
                  : 'text-oman-beige hover:text-oman-gold'
              }`}
            >
              <Icon size={20} className={active ? 'mb-1 animate-bounce' : 'mb-1'} />
              <span className={`text-xs font-medium ${active ? 'gold-glow' : ''}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;
