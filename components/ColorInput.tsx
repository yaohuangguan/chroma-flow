import React from 'react';

interface ColorInputProps {
  label: string;
  color: string;
  onChange: (value: string) => void;
}

export const ColorInput: React.FC<ColorInputProps> = ({ label, color, onChange }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</label>
      <div className="relative flex items-center gap-3 bg-white/50 border border-white/20 p-2 rounded-xl backdrop-blur-sm transition-all hover:bg-white/80 group">
        <div 
          className="w-10 h-10 rounded-lg shadow-inner border border-black/10 flex-shrink-0 relative overflow-hidden"
          style={{ backgroundColor: color }}
        >
          <input 
            type="color" 
            value={color}
            onChange={(e) => onChange(e.target.value)}
            className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer opacity-0"
          />
        </div>
        <input
          type="text"
          value={color.toUpperCase()}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent border-none outline-none font-mono text-slate-800 w-full text-sm font-bold tracking-wide"
        />
      </div>
    </div>
  );
};
