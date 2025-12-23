import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, Check, Zap, Download, Github, History as HistoryIcon, BookmarkPlus, Palette as PaletteIcon, Settings2, Trash2 } from 'lucide-react';
import { GradientData, Preset } from './types';
import { POPULAR_PRESETS } from './constants';
import { PresetCard } from './components/PresetCard';
import { GradientEditor } from './components/GradientEditor';
import { hexToRgb, hexToHsl } from './utils/color';

type ColorFormat = 'hex' | 'rgb' | 'hsl';

const App: React.FC = () => {
  const [gradient, setGradient] = useState<GradientData>({
    type: 'linear',
    angle: 135,
    stops: [
      { id: '1', color: '#8EC5FC', position: 0 },
      { id: '2', color: '#E0C3FC', position: 100 }
    ],
    name: "Lavender Dreams"
  });
  
  const [history, setHistory] = useState<GradientData[]>([]);
  const [activeTab, setActiveTab] = useState<'presets' | 'history'>('presets');
  const [format, setFormat] = useState<ColorFormat>('hex');
  const [copied, setCopied] = useState(false);
  const [paletteCopied, setPaletteCopied] = useState<string | null>(null);

  // Helper: Generate CSS based on format
  const formatColor = (hex: string) => {
    switch (format) {
      case 'rgb': return hexToRgb(hex);
      case 'hsl': return hexToHsl(hex);
      default: return hex;
    }
  };

  const generateCss = (g: GradientData, useFormat: boolean = true) => {
    const sortedStops = [...g.stops].sort((a, b) => a.position - b.position);
    const stopsStr = sortedStops.map(s => `${useFormat ? formatColor(s.color) : s.color} ${s.position}%`).join(', ');
    return g.type === 'linear' 
      ? `linear-gradient(${g.angle}deg, ${stopsStr})`
      : `radial-gradient(circle, ${stopsStr})`;
  };

  const currentCss = generateCss(gradient);
  
  // Calculate fallback color (first stop)
  const sortedStops = [...gradient.stops].sort((a, b) => a.position - b.position);
  const fallbackColor = sortedStops.length > 0 ? formatColor(sortedStops[0].color) : '#ffffff';

  const addToHistory = (g: GradientData) => {
    setHistory(prev => {
      // Prevent duplicates at the top of the stack
      if (prev.length > 0 && JSON.stringify(prev[0].stops) === JSON.stringify(g.stops)) return prev;
      return [g, ...prev].slice(0, 20);
    });
  };

  // Auto-save randomizations or preset clicks to history
  const handleRandomize = () => {
    const randomColor = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    const newGradient: GradientData = {
      type: Math.random() > 0.5 ? 'linear' : 'radial',
      angle: Math.floor(Math.random() * 360),
      stops: [
        { id: '1', color: randomColor(), position: 0 },
        { id: '2', color: randomColor(), position: 100 }
      ],
      name: 'Random Vibes'
    };
    setGradient(newGradient);
    addToHistory(newGradient);
  };

  const handlePresetClick = (p: Preset) => {
    const newG = { ...p.data, name: p.name };
    setGradient(newG);
    addToHistory(newG);
  };

  const handleCopy = () => {
    const code = `background: ${fallbackColor};\nbackground: ${currentCss};`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyColor = (color: string) => {
    navigator.clipboard.writeText(formatColor(color));
    setPaletteCopied(color);
    setTimeout(() => setPaletteCopied(null), 1500);
  };

  const handleSaveCurrent = () => {
    addToHistory({ ...gradient, name: `Custom Save ${new Date().toLocaleTimeString()}` });
    setActiveTab('history');
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 transition-all duration-700 ease-in-out relative overflow-hidden"
      style={{ background: generateCss(gradient, false) }}
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8 items-start relative z-10">
        
        {/* Main Editor Card */}
        <div className="w-full md:w-[400px] flex-shrink-0 bg-white/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-3xl p-8 border border-white/50 flex flex-col gap-8 animate-fade-in-up">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Chroma<span className="text-purple-600">Flow</span>
            </h1>
            <div className="flex gap-1">
              <button 
                onClick={handleSaveCurrent}
                className="p-2 text-slate-400 hover:text-purple-600 transition-colors rounded-full hover:bg-purple-50"
                title="Save to History"
              >
                <BookmarkPlus className="w-5 h-5" />
              </button>
              <button 
                onClick={handleRandomize}
                className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-full hover:bg-slate-100"
                title="Randomize"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>

          <GradientEditor data={gradient} onChange={setGradient} />

          <div className="pt-2">
            <button 
              onClick={handleCopy}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2
                ${copied 
                  ? 'bg-green-500 text-white shadow-green-500/30' 
                  : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/30'
                }`}
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              {copied ? 'Copied!' : 'Copy CSS'}
            </button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex-1 flex flex-col gap-6 w-full animate-fade-in-up delay-100 min-w-0">
          
          {/* Top Row: CSS Output & Palette */}
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* CSS Output Card */}
            <div className="flex-[2] bg-slate-900/80 backdrop-blur-xl shadow-2xl rounded-3xl p-6 border border-white/10 text-slate-300 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="flex gap-1.5">
                     <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="ml-2 text-xs font-mono font-bold uppercase tracking-wider">Output</span>
                </div>
                
                {/* Format Switcher */}
                <div className="flex bg-black/30 rounded-lg p-1">
                  {(['hex', 'rgb', 'hsl'] as ColorFormat[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFormat(f)}
                      className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md transition-all ${format === f ? 'bg-white/20 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="font-mono text-xs sm:text-sm leading-relaxed opacity-90 overflow-x-auto whitespace-pre-wrap">
                <span className="text-slate-500 select-none">/* Fallback for old browsers */</span>
                <br />
                <span className="text-pink-400">background</span>: {fallbackColor};
                <br /><br />
                <span className="text-pink-400">background</span>: {currentCss};
              </div>
            </div>

            {/* Palette Card */}
            <div className="flex-1 bg-white/60 backdrop-blur-xl shadow-xl rounded-3xl p-6 border border-white/40 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3 text-slate-700">
                 <PaletteIcon className="w-4 h-4 text-purple-500" />
                 <h2 className="text-xs font-bold uppercase tracking-widest">Palette</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {[...gradient.stops].sort((a,b)=>a.position-b.position).map((stop) => (
                   <button
                     key={stop.id}
                     onClick={() => handleCopyColor(stop.color)}
                     className="relative group w-10 h-10 rounded-full shadow-sm ring-1 ring-black/5 hover:scale-110 hover:ring-2 hover:ring-purple-400 transition-all"
                     style={{ backgroundColor: stop.color }}
                     title={`Copy ${formatColor(stop.color)}`}
                   >
                     {paletteCopied === stop.color && (
                       <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-full animate-in fade-in zoom-in">
                         <Check className="w-4 h-4 text-white" />
                       </div>
                     )}
                   </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Area: Tabs & Grid */}
          <div className="bg-white/60 backdrop-blur-xl shadow-xl rounded-3xl p-6 border border-white/40 flex-1 flex flex-col">
            
            <div className="flex items-center justify-between mb-6">
               <div className="flex gap-6 border-b border-slate-200/50 pb-1">
                 <button 
                   onClick={() => setActiveTab('presets')}
                   className={`flex items-center gap-2 pb-2 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 ${activeTab === 'presets' ? 'text-purple-600 border-purple-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                 >
                   <Zap className="w-4 h-4" /> Trending
                 </button>
                 <button 
                   onClick={() => setActiveTab('history')}
                   className={`flex items-center gap-2 pb-2 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 ${activeTab === 'history' ? 'text-purple-600 border-purple-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                 >
                   <HistoryIcon className="w-4 h-4" /> History
                 </button>
               </div>

               {activeTab === 'history' && history.length > 0 && (
                 <button onClick={() => setHistory([])} className="text-slate-400 hover:text-red-500 transition-colors">
                   <Trash2 className="w-4 h-4" />
                 </button>
               )}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[400px] min-h-[200px] pr-2">
              {activeTab === 'presets' ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                  {POPULAR_PRESETS.map((preset, idx) => (
                    <div key={idx} className="flex justify-center">
                       <PresetCard preset={preset} onClick={(p) => handlePresetClick(p)} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                  {history.length === 0 ? (
                    <div className="col-span-full text-center py-10 text-slate-400 text-sm font-medium">
                      No history yet. Create some magic! ✨
                    </div>
                  ) : (
                    history.map((h, idx) => (
                      <div key={idx} className="flex justify-center animate-in fade-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                         <PresetCard 
                            preset={{ name: h.name || 'Untitled', data: h }} 
                            onClick={(p) => setGradient(p.data)} 
                         />
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end pr-4">
             <div className="flex items-center gap-1.5 text-xs font-medium text-white/80 bg-black/20 px-4 py-2 rounded-full backdrop-blur-md hover:bg-black/30 transition-colors cursor-default">
                <span>Built by <span className="font-bold text-white">sam</span> with</span>
                <span className="text-red-300 animate-pulse">❤</span>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;