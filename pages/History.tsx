
import React, { useEffect, useState } from 'react';
import { GenerationJob } from '../types';

const History: React.FC = () => {
  const [history, setHistory] = useState<GenerationJob[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('adv_history') || '[]');
    setHistory(data);
  }, []);

  const clearHistory = () => {
    if (confirm('AUTHORIZATION REQUIRED: DELETE ALL ARCHIVED ASSETS?')) {
        localStorage.removeItem('adv_history');
        setHistory([]);
    }
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between mb-16">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">NEURAL ARCHIVES</h1>
          <p className="text-zinc-500 text-xs font-bold tracking-[0.3em] uppercase">Storage Capacity: 100% Optimized</p>
        </div>
        {history.length > 0 && (
            <button onClick={clearHistory} className="text-zinc-600 hover:text-red-500 text-[10px] font-black tracking-widest uppercase transition-colors">PURGE_DATA</button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="glass rounded-[3rem] p-32 text-center border-white/5 flex flex-col items-center justify-center space-y-8">
          <div className="w-20 h-20 bg-zinc-900 rounded-[2rem] flex items-center justify-center mx-auto border border-white/5 opacity-40">
            <svg className="w-10 h-10 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          </div>
          <p className="text-zinc-500 font-bold tracking-[0.3em] uppercase max-w-sm">No neural data segments found. Initiate factory assembly to archive visuals.</p>
          <a href="#/generate" className="px-10 py-4 bg-white text-black rounded-full font-black uppercase text-xs tracking-widest hover:bg-purple-600 hover:text-white transition-all">INITIALIZE FORGE</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {history.map((job) => (
            <div key={job.id} className="glass rounded-[2.5rem] overflow-hidden border border-white/5 group hover:pulse-border transition-all flex flex-col h-full">
              <div className="aspect-[16/10] relative bg-black shadow-inner overflow-hidden">
                {job.videoUrl ? (
                  <video src={job.videoUrl} className="w-full h-full object-cover" muted loop onMouseOver={(e) => e.currentTarget.play()} onMouseOut={(e) => e.currentTarget.pause()} />
                ) : (
                  <img src={job.thumbnail} className="w-full h-full object-cover opacity-50 blur-sm" />
                )}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10">{job.resolution}</div>
                <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
              <div className="p-8 space-y-6 flex-grow flex flex-col">
                <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase tracking-widest border border-purple-500/20 italic">{job.style}</span>
                    <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{new Date(job.timestamp).toLocaleDateString()}</span>
                </div>
                <p className="text-xs font-bold text-zinc-400 line-clamp-2 uppercase tracking-tight leading-relaxed flex-grow">{job.prompt}</p>
                <div className="flex items-center gap-4 pt-4">
                  <a 
                    href={job.videoUrl} 
                    download={`dopaem-${job.id}.mp4`}
                    className="flex-1 py-3 bg-zinc-900 hover:bg-white hover:text-black text-[10px] font-black tracking-[0.2em] uppercase rounded-full text-center transition-all border border-white/5"
                  >
                    EXTRACT
                  </a>
                  <button className="p-3 glass hover:bg-white/10 rounded-full border border-white/10">
                    <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
