
import React, { useState, useRef } from 'react';
import { VIDEO_STYLES } from '../constants';
import { VideoStyle, VideoResolution, AspectRatio, GenerationJob } from '../types';
import { generateProductVideo, checkApiKey, openApiKeyDialog } from '../services/geminiService';

const Generate: React.FC = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<VideoStyle>('cinematic');
  const [resolution, setResolution] = useState<VideoResolution>('1080p');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selected);
    }
  };

  const handleGenerate = async () => {
    if (!preview || !prompt) {
      setError("Input parameters missing: Image and Prompt required.");
      return;
    }

    const hasKey = await checkApiKey();
    if (!hasKey) {
      setError("API Key Required. Initializing selector...");
      await openApiKeyDialog();
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedVideo(null);
    setProgressMsg("INITIALIZING NEURAL NETWORKS...");

    try {
      // Dynamic progress messages to maintain user engagement during the 60s+ wait
      const messages = [
        "PARSING VISUAL VECTORS...",
        "CALIBRATING LIGHTING MATRICES...",
        "SYNTHESIZING TEMPORAL DATA...",
        "ANIMATING MESH TOPOLOGY...",
        "RENDER ENGINE AT 60%...",
        "FINALIZING PIXEL BUFFERS...",
        "EXPORTING ADAPTIVE BITRATE..."
      ];
      
      let msgIndex = 0;
      const interval = setInterval(() => {
        if (msgIndex < messages.length) {
          setProgressMsg(messages[msgIndex]);
          msgIndex++;
        }
      }, 12000);

      const finalPrompt = `Professional cinematic advertising video. ${prompt}. Style aesthetic: ${style}. High resolution, studio lighting, smooth camera movement, commercial grade masterpiece.`;
      
      const videoUrl = await generateProductVideo(preview, finalPrompt, resolution, aspectRatio);
      
      clearInterval(interval);
      setGeneratedVideo(videoUrl);
      
      // Store in local archives
      const history: GenerationJob[] = JSON.parse(localStorage.getItem('adv_history') || '[]');
      const newJob: GenerationJob = {
          id: Date.now().toString(),
          prompt,
          style,
          resolution,
          status: 'completed',
          videoUrl,
          timestamp: Date.now(),
          thumbnail: preview
      };
      localStorage.setItem('adv_history', JSON.stringify([newJob, ...history]));

    } catch (err: any) {
      console.error(err);
      setError(err.message || "SYSTEM FAILURE: RE-INITIALIZE PROCESS.");
    } finally {
      setIsGenerating(false);
      setProgressMsg("");
    }
  };

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 relative">
      <div className="absolute top-40 left-0 w-20 h-[1px] bg-purple-500/30"></div>
      <div className="absolute top-40 right-0 w-20 h-[1px] bg-purple-500/30"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Input Panel */}
        <div className="lg:col-span-7 space-y-10">
          <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">AD FACTORY</h1>
            <p className="text-zinc-500 text-xs font-bold tracking-[0.3em] uppercase">Status: Forge Ready</p>
          </div>

          <div className="space-y-8 glass p-8 rounded-[2.5rem] border-white/5 neon-glow">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">01 // VISUAL INPUT</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`group relative border border-dashed rounded-3xl p-4 transition-all cursor-pointer overflow-hidden min-h-[250px] flex items-center justify-center ${preview ? 'border-purple-500/50' : 'border-zinc-800 hover:border-purple-500/30'}`}
              >
                {preview ? (
                  <div className="relative w-full h-full">
                    <img src={preview} alt="Source" className="max-h-64 mx-auto rounded-2xl shadow-2xl object-contain" />
                    <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl backdrop-blur-sm">
                      <span className="text-xs font-black uppercase tracking-widest text-white px-6 py-3 bg-black/60 rounded-full border border-white/10">SWAP_ASSET</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/5">
                        <svg className="w-6 h-6 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    </div>
                    <p className="text-zinc-500 text-xs font-bold tracking-widest uppercase">Select Component</p>
                  </div>
                )}
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">02 // SCENE LOGIC</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="DEFINE KINETIC BEHAVIORS..."
                className="w-full h-32 bg-black/40 border border-zinc-800 rounded-3xl p-6 text-white focus:outline-none focus:border-purple-500/50 transition-all font-medium placeholder:text-zinc-700 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
               <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">03 // STYLE_V4</label>
                 <select 
                   value={style}
                   onChange={(e) => setStyle(e.target.value as VideoStyle)}
                   className="w-full bg-black/40 border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500/50 text-sm font-bold appearance-none italic"
                 >
                   {VIDEO_STYLES.map(s => <option key={s.value} value={s.value}>{s.label.toUpperCase()}</option>)}
                 </select>
               </div>
               <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">04 // FIDELITY</label>
                 <select 
                   value={resolution}
                   onChange={(e) => setResolution(e.target.value as VideoResolution)}
                   className="w-full bg-black/40 border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500/50 text-sm font-bold appearance-none italic"
                 >
                   <option value="720p">HD_FAST (720P)</option>
                   <option value="1080p">UHD_PRO (1080P)</option>
                 </select>
               </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`w-full py-6 rounded-full font-black text-xl tracking-[0.2em] uppercase transition-all shadow-2xl overflow-hidden relative group ${isGenerating ? 'bg-zinc-900 text-zinc-600 cursor-not-allowed' : 'bg-white text-black hover:bg-purple-600 hover:text-white active:scale-95'}`}
            >
              <span className="relative z-10">{isGenerating ? 'FORGING...' : 'INITIALIZE FORGE'}</span>
              {!isGenerating && <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>}
            </button>
            
            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-[10px] font-black tracking-widest uppercase text-center animate-pulse">
                   SYSTEM_ALERT // {error}
                </div>
            )}
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32 space-y-6">
            <div className="glass rounded-[3rem] p-4 aspect-[9/11] flex flex-col items-center justify-center relative overflow-hidden border-white/5 shadow-2xl bg-black/40">
                {isGenerating ? (
                <div className="text-center space-y-8 z-10 w-full px-10">
                    <div className="relative w-32 h-32 mx-auto">
                        <div className="absolute inset-0 border-t-2 border-purple-500 rounded-full animate-spin"></div>
                        <div className="absolute inset-2 border-r-2 border-blue-500 rounded-full animate-spin" style={{animationDirection: 'reverse'}}></div>
                        <div className="absolute inset-4 border-b-2 border-white/20 rounded-full animate-spin"></div>
                    </div>
                    <div className="space-y-4">
                        <p className="text-2xl font-black italic uppercase tracking-tighter">SYNTHESIZING</p>
                        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-purple-600 to-blue-600 animate-[loading_2s_infinite]"></div>
                        </div>
                        <p className="text-zinc-500 text-[10px] font-bold tracking-[0.4em] uppercase h-4">{progressMsg}</p>
                    </div>
                </div>
                ) : generatedVideo ? (
                <div className="w-full h-full flex flex-col gap-6 p-2">
                    <div className="flex-grow rounded-[2.5rem] overflow-hidden bg-black shadow-inner border border-white/5">
                        <video src={generatedVideo} controls className="w-full h-full object-contain" autoPlay loop />
                    </div>
                    <div className="flex gap-4">
                    <a 
                        href={generatedVideo} 
                        download="dopaem-forge.mp4"
                        className="flex-1 py-5 bg-white text-black hover:bg-purple-600 hover:text-white rounded-full font-black text-center transition-all text-sm tracking-widest uppercase shadow-xl"
                    >
                        EXTRACT_MP4
                    </a>
                    <button 
                        onClick={() => { setGeneratedVideo(null); }}
                        className="px-6 py-5 glass hover:bg-white/5 rounded-full font-black transition-all text-xs tracking-widest uppercase border border-white/10"
                    >
                        PURGE
                    </button>
                    </div>
                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.3em] text-center">COMMERCIAL_USAGE_READY</p>
                </div>
                ) : (
                <div className="text-center space-y-6 opacity-30 z-10">
                    <div className="w-24 h-24 bg-zinc-900 rounded-[2rem] flex items-center justify-center mx-auto mb-4 border border-white/5">
                    <svg className="w-10 h-10 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    </div>
                    <p className="text-zinc-500 font-black tracking-[0.4em] text-[10px] uppercase">AWAITING_INPUT_SIGNAL</p>
                </div>
                )}
                
                <div className="absolute top-10 left-10 w-4 h-4 border-t border-l border-white/20"></div>
                <div className="absolute top-10 right-10 w-4 h-4 border-t border-r border-white/20"></div>
                <div className="absolute bottom-10 left-10 w-4 h-4 border-b border-l border-white/20"></div>
                <div className="absolute bottom-10 right-10 w-4 h-4 border-b border-r border-white/20"></div>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Generate;
