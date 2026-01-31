
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/30 transform rotate-3">
            D
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">Dopaem</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <Link to="/dashboard" className={`text-sm font-bold tracking-widest uppercase transition-all ${isActive('/dashboard') ? 'text-purple-400' : 'text-zinc-500 hover:text-white'}`}>Terminal</Link>
          <Link to="/generate" className={`text-sm font-bold tracking-widest uppercase transition-all ${isActive('/generate') ? 'text-purple-400' : 'text-zinc-500 hover:text-white'}`}>Factory</Link>
          <Link to="/history" className={`text-sm font-bold tracking-widest uppercase transition-all ${isActive('/history') ? 'text-purple-400' : 'text-zinc-500 hover:text-white'}`}>Archives</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/auth" className="text-xs font-bold tracking-widest uppercase text-zinc-500 hover:text-purple-400 transition-colors">Access</Link>
          <Link to="/generate" className="px-6 py-2.5 bg-white text-black hover:bg-purple-500 hover:text-white rounded-full text-xs font-black tracking-widest uppercase transition-all transform hover:scale-105 shadow-xl shadow-white/10">
            Initialize
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
