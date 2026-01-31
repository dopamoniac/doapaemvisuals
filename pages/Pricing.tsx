
import React from 'react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <div className="pt-40 pb-24 max-w-7xl mx-auto px-4 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-purple-600/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-6 leading-none">ZERO COST <br /><span className="gradient-text">MAXIMUM DOPAMINE.</span></h1>
        <p className="text-zinc-500 font-bold tracking-[0.4em] uppercase text-xs">Protocol: Open Accessibility Enabled</p>
      </div>

      <div className="max-w-xl mx-auto">
        {PRICING_PLANS.map((plan) => (
          <div key={plan.id} className="glass rounded-[3.5rem] p-12 border border-purple-500/30 bg-purple-500/5 flex flex-col h-full relative neon-glow pulse-border">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-purple-600 text-white text-[10px] font-black rounded-full uppercase tracking-[0.3em] shadow-lg shadow-purple-600/30">CURRENT DEPLOYMENT</span>
            
            <h3 className="text-3xl font-black italic mb-2 text-center tracking-tighter uppercase">{plan.name}</h3>
            <div className="mb-12 text-center">
              <span className="text-7xl font-black italic tracking-tighter">{plan.price}</span>
              <span className="text-zinc-500 text-sm font-bold tracking-widest uppercase ml-2">/ FOREVER</span>
            </div>
            
            <ul className="space-y-6 mb-16 flex-grow px-4">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-4 text-zinc-300">
                  <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-purple-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  </div>
                  <span className="text-sm font-bold tracking-wide uppercase italic">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className="w-full py-6 bg-white text-black hover:bg-purple-600 hover:text-white rounded-full font-black text-xl transition-all shadow-2xl tracking-widest uppercase italic">
              INITIALIZE FORGE
            </button>
          </div>
        ))}
      </div>

      <div className="mt-40 glass rounded-[3rem] p-16 text-center border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        </div>
        <h3 className="text-2xl font-black italic uppercase tracking-widest mb-6">THE NEURAL MISSION</h3>
        <p className="text-zinc-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
          Dopaem is engineered to democratize elite-tier cinematic production. We utilize decentralized compute and the Gemini Veo architecture to ensure every brand has access to visual excellence without financial barriers.
        </p>
        <button className="px-12 py-4 bg-zinc-900 text-white font-black rounded-full hover:bg-white hover:text-black transition-all text-xs tracking-[0.3em] border border-white/5 uppercase italic">
          CONNECT WITH CORES
        </button>
      </div>
    </div>
  );
};

export default Pricing;
