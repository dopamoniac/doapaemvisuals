
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Generate from './pages/Generate';
import Pricing from './pages/Pricing';
import History from './pages/History';

const Dashboard = () => (
  <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
    <div className="flex items-center justify-between mb-16">
        <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">FACTORY TERMINAL</h1>
            <p className="text-zinc-500 text-xs font-bold tracking-[0.3em] uppercase">Session ID: 0X-DE-82-AD</p>
        </div>
        <Link to="/generate" className="px-8 py-3 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-full hover:bg-purple-600 hover:text-white transition-all">NEW ASSEMBLY</Link>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:pulse-border transition-all group">
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">FORGE CREDITS</p>
            <h2 className="text-5xl font-black italic group-hover:text-purple-400 transition-colors">UNLIMITED</h2>
        </div>
        <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:pulse-border transition-all group">
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">DEPLOYED ASSETS</p>
            <h2 className="text-5xl font-black italic group-hover:text-blue-400 transition-colors">--</h2>
        </div>
        <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:pulse-border transition-all group">
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">PROTOCOL</p>
            <h2 className="text-5xl font-black italic group-hover:text-white transition-colors">OPEN_V3</h2>
        </div>
    </div>
    
    <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-black italic uppercase tracking-widest">LATEST TELEMETRY</h2>
        <Link to="/history" className="text-zinc-500 text-xs font-bold hover:text-purple-400 transition-colors uppercase tracking-widest">ARCHIVE_ACCESS</Link>
    </div>
    
    <div className="glass p-20 rounded-[3rem] border-white/5 text-center flex flex-col items-center justify-center space-y-8 opacity-50">
        <div className="w-20 h-20 bg-zinc-900 rounded-[2rem] flex items-center justify-center border border-white/5">
            <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        </div>
        <p className="text-zinc-500 font-bold tracking-[0.2em] uppercase max-w-sm">No asset activity detected. Forge your first cinematic ad to populate the terminal.</p>
        <Link to="/generate" className="px-10 py-4 glass hover:bg-white/5 rounded-full font-black uppercase tracking-widest text-sm border border-white/10">START FORGING</Link>
    </div>
  </div>
);

const Auth = () => (
    <div className="pt-40 pb-24 max-w-lg mx-auto px-4">
        <div className="glass p-12 rounded-[3rem] border-white/5 neon-glow">
            <h2 className="text-4xl font-black italic uppercase text-center mb-10 tracking-tighter">AUTHENTICATE</h2>
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-500 tracking-[0.3em] uppercase ml-4">NEURAL_ID</label>
                    <input className="w-full bg-black/40 border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500/50 transition-all font-medium" placeholder="USER@DOPAEM.AI" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-500 tracking-[0.3em] uppercase ml-4">ACCESS_KEY</label>
                    <input className="w-full bg-black/40 border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500/50 transition-all font-medium" type="password" placeholder="••••••••••••" />
                </div>
                <button className="w-full py-5 bg-white text-black hover:bg-purple-600 hover:text-white rounded-full font-black text-lg transition-all shadow-xl mt-6 uppercase tracking-widest">INITIALIZE SESSION</button>
            </div>
            <p className="text-center text-zinc-600 mt-10 text-[10px] font-black tracking-widest uppercase">Unauthorized access is logged by the neural core.</p>
        </div>
    </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/generate" element={<Generate />} />
            <Route path="/history" element={<History />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>
        
        <footer className="border-t border-white/5 py-20 glass mt-40">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              <div className="col-span-2 space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center font-bold text-white transform rotate-3 shadow-lg shadow-purple-500/20">D</div>
                  <span className="text-2xl font-black tracking-tighter italic uppercase">Dopaem</span>
                </div>
                <p className="text-zinc-500 max-w-xs font-medium leading-relaxed">The high-frequency neural factory for visual storytelling. Free. Forever. Futuristic.</p>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-8 italic">FACTORY</h4>
                <ul className="space-y-4 text-sm text-zinc-500 font-bold uppercase tracking-widest text-[10px]">
                  <li><Link to="/generate" className="hover:text-purple-400 transition-colors">Initialize</Link></li>
                  <li><Link to="/history" className="hover:text-purple-400 transition-colors">Archives</Link></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Neural Docs</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-8 italic">PROTOCOLS</h4>
                <ul className="space-y-4 text-sm text-zinc-500 font-bold uppercase tracking-widest text-[10px]">
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Ethics</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Commercial</a></li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-12">
              <p className="text-zinc-600 text-[10px] font-black tracking-widest uppercase">&copy; 2025 DOPAEM NEURAL TECHNOLOGIES INC. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-10">
                <a href="#" className="text-zinc-600 hover:text-white transition-colors"><span className="sr-only">X</span><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
                <a href="#" className="text-zinc-600 hover:text-white transition-colors"><span className="sr-only">GitHub</span><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
