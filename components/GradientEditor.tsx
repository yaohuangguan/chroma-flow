import React from 'react';
import { Plus, X, RotateCw, Circle, LayoutTemplate } from 'lucide-react';
import { GradientData, GradientStop } from '../types';

interface GradientEditorProps {
  data: GradientData;
  onChange: (data: GradientData) => void;
}

export const GradientEditor: React.FC<GradientEditorProps> = ({ data, onChange }) => {
  
  const updateStop = (id: string, updates: Partial<GradientStop>) => {
    const newStops = data.stops.map(stop => 
      stop.id === id ? { ...stop, ...updates } : stop
    );
    onChange({ ...data, stops: newStops });
  };

  const addStop = () => {
    if (data.stops.length >= 5) return;
    const lastPos = data.stops[data.stops.length - 1]?.position ?? 100;
    const newPos = lastPos >= 90 ? 50 : lastPos + 10;
    
    const newStop: GradientStop = {
      id: Math.random().toString(36).substr(2, 9),
      color: '#ffffff',
      position: newPos
    };
    onChange({ ...data, stops: [...data.stops, newStop].sort((a, b) => a.position - b.position) });
  };

  const removeStop = (id: string) => {
    if (data.stops.length <= 2) return;
    onChange({ ...data, stops: data.stops.filter(s => s.id !== id) });
  };

  return (
    <div className="space-y-6 w-full">
      
      {/* Top Bar: Type & Angle */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
          <button
            onClick={() => onChange({ ...data, type: 'linear' })}
            className={`p-2 rounded-lg transition-all duration-300 ${data.type === 'linear' ? 'bg-white shadow-sm text-slate-900 transform scale-105' : 'text-slate-400 hover:text-slate-600'}`}
            title="Linear Gradient"
          >
            <LayoutTemplate className="w-4 h-4" />
          </button>
          <button
            onClick={() => onChange({ ...data, type: 'radial' })}
            className={`p-2 rounded-lg transition-all duration-300 ${data.type === 'radial' ? 'bg-white shadow-sm text-slate-900 transform scale-105' : 'text-slate-400 hover:text-slate-600'}`}
            title="Radial Gradient"
          >
            <Circle className="w-4 h-4" />
          </button>
        </div>

        {data.type === 'linear' && (
          <div className="flex-1 flex items-center gap-3 bg-white/50 px-4 py-2 rounded-xl border border-white/40 transition-all focus-within:bg-white/80 focus-within:shadow-sm">
            <RotateCw className="w-4 h-4 text-slate-400" />
            <input
              type="range"
              min="0"
              max="360"
              value={data.angle}
              onChange={(e) => onChange({ ...data, angle: Number(e.target.value) })}
              className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-800 hover:accent-purple-600 transition-colors"
            />
            <span className="text-xs font-mono font-bold text-slate-600 w-8 text-right">{data.angle}°</span>
          </div>
        )}
      </div>

      {/* Visual Gradient Slider */}
      <div className="px-1 py-2">
        <div 
          className="relative h-4 w-full rounded-full shadow-inner ring-1 ring-black/5 mb-2 transition-all duration-500 ease-out"
          style={{ background: `linear-gradient(to right, ${[...data.stops].sort((a,b)=>a.position-b.position).map(s => `${s.color} ${s.position}%`).join(', ')})` }}
        >
           {data.stops.map((stop) => (
             <div 
                key={stop.id}
                className="absolute w-6 h-6 -top-1 -ml-3 cursor-grab active:cursor-grabbing group z-10 hover:z-20"
                style={{ left: `${stop.position}%` }}
                onMouseDown={(e) => {
                  const bar = e.currentTarget.parentElement;
                  if (!bar) return;
                  const moveHandler = (moveEvent: MouseEvent) => {
                    const rect = bar.getBoundingClientRect();
                    let newPos = ((moveEvent.clientX - rect.left) / rect.width) * 100;
                    newPos = Math.max(0, Math.min(100, newPos));
                    updateStop(stop.id, { position: Math.round(newPos) });
                  };
                  const upHandler = () => {
                    document.removeEventListener('mousemove', moveHandler);
                    document.removeEventListener('mouseup', upHandler);
                  };
                  document.addEventListener('mousemove', moveHandler);
                  document.addEventListener('mouseup', upHandler);
                }}
             >
                <div 
                  className="w-full h-full rounded-full border-2 border-white shadow-lg ring-1 ring-black/10 transition-all duration-200 ease-out transform group-hover:scale-125 group-active:scale-95" 
                  style={{ backgroundColor: stop.color }} 
                />
             </div>
           ))}
        </div>
      </div>

      {/* Color Cards List */}
      <div className="space-y-3">
        {data.stops.map((stop, index) => (
          <div key={stop.id} className="flex items-center gap-3 bg-white/60 p-2 pl-3 rounded-xl border border-white/40 backdrop-blur-sm transition-all hover:bg-white/80 hover:shadow-sm hover:translate-x-1 group">
            
            {/* Color Input */}
            <div className="relative w-8 h-8 rounded-full shadow-sm ring-1 ring-black/5 overflow-hidden flex-shrink-0 cursor-pointer transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
               <div className="absolute inset-0 transition-colors duration-500" style={{ backgroundColor: stop.color }} />
               <input 
                  type="color" 
                  value={stop.color}
                  onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
               />
            </div>
            
            {/* Hex Input */}
            <div className="flex-1">
               <input 
                  type="text" 
                  value={stop.color.toUpperCase()} 
                  onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                  className="bg-transparent text-sm font-mono font-bold text-slate-700 outline-none w-full uppercase placeholder:text-slate-400 focus:text-purple-600 transition-colors"
               />
            </div>

            {/* Position Display */}
            <div className="text-[10px] font-bold text-slate-400 bg-slate-100/80 px-2 py-1 rounded-md min-w-[3rem] text-center">
              {Math.round(stop.position)}%
            </div>

            {/* Remove Button */}
            <button
              onClick={() => removeStop(stop.id)}
              disabled={data.stops.length <= 2}
              className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add Button */}
      {data.stops.length < 5 && (
        <button
          onClick={addStop}
          className="w-full py-3 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 font-bold text-xs uppercase tracking-wider hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50 hover:shadow-sm transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
        >
          <Plus className="w-4 h-4" /> Add Color
        </button>
      )}
    </div>
  );
};
