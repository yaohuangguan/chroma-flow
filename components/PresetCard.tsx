import React from 'react';
import { Preset } from '../types';

interface PresetCardProps {
  preset: Preset;
  onClick: (preset: Preset) => void;
}

export const PresetCard: React.FC<PresetCardProps> = ({ preset, onClick }) => {
  const { data } = preset;
  
  // Generate CSS string from GradientData
  const stopsStr = data.stops.map(s => `${s.color} ${s.position}%`).join(', ');
  const background = data.type === 'linear' 
    ? `linear-gradient(${data.angle}deg, ${stopsStr})`
    : `radial-gradient(circle, ${stopsStr})`;

  return (
    <button
      onClick={() => onClick(preset)}
      className="group relative flex flex-col items-center gap-2 transition-all hover:scale-105 focus:outline-none"
      title={preset.name}
    >
      <div 
        className="w-12 h-12 rounded-full shadow-lg border-2 border-white transition-transform group-hover:shadow-xl group-active:scale-95"
        style={{ background }}
      />
      <span className="text-[10px] font-medium text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-5 whitespace-nowrap bg-white/80 px-2 py-0.5 rounded-full backdrop-blur-md">
        {preset.name}
      </span>
    </button>
  );
};