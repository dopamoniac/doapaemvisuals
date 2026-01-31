
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="relative pt-32 pb-12 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full"></div>

      <section className="max-w-7xl mx-auto px-4 pt-20 pb-40 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 text-purple-300 text-[10px] font-black tracking-[0.2em] uppercase mb-10 neon-glow">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
          Neural Engine V3.1 Active
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-[0.9] italic">
          VISUAL <br />
          <span className="gradient-text">DOPAMINE.</span>
        </h1>
        
        <p className="text-zinc-400 text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-light">
          Harness the raw power of Gemini Veo to forge hyper-cinematic advertising sequences. Instant generation. Infinite scale. <span className="text-white font-bold italic">Zero cost.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="/generate" className="group relative w-full sm:w-auto px-12 py-5 bg-white text-black rounded-full font-black text-xl transition-all hover:bg-purple-600 hover:text-white overflow-hidden">
            <span className="relative z-10">GENERATE NOW</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>
          <Link to="/dashboard" className="w-full sm:w-auto px-12 py-5 glass hover:bg-white/5 rounded-full font-black text-xl transition-all border border-white/10">
            VIEW TERMINAL
          </Link>
        </div>

        <div className="mt-40 grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
                { title: "KINETIC", desc: "Advanced motion vectors for dynamic product shots.", icon: "⚡" },
                { title: "NEURAL", desc: "Context-aware lighting and texture mapping.", icon: "🧠" },
                { title: "PRO-RES", desc: "Native 1080p export with 4K upscaling.", icon: "💎" },
                { title: "OPEN", desc: "Full commercial usage rights guaranteed.", icon: "🔓" }
            ].map((feature, i) => (
                <div key={i} className="p-8 glass rounded-[2rem] text-left border-white/5 hover:pulse-border transition-all">
                    <div className="text-3xl mb-6">{feature.icon}</div>
                    <h3 className="text-lg font-black mb-3 tracking-widest uppercase italic">{feature.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
            ))}
        </div>
      </section>

      <section className="py-24 relative">
        <div className="absolute inset-0 bg-white/[0.02] -skew-y-3"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <p className="text-zinc-600 font-bold uppercase tracking-[0.4em] text-[10px] mb-16">INTEGRATED WITH GLOBAL INFRASTRUCTURE</p>
            <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale contrast-200">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-6" alt="Google" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" className="h-8" alt="IBM" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-6" alt="Microsoft" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" className="h-6" alt="Amazon" />
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
