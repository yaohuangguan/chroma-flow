import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { generateGradientFromMood } from '../services/geminiService';
import { GradientData } from '../types';

interface AIGeneratorProps {
  onApply: (data: GradientData) => void;
}

export const AIGenerator: React.FC<AIGeneratorProps> = ({ onApply }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const result = await generateGradientFromMood(prompt);
      onApply(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 pt-6 border-t border-slate-200">
      <div className="flex items-center gap-2 mb-3">
        <Wand2 className="w-4 h-4 text-purple-600" />
        <h3 className="text-sm font-bold text-slate-700">AI Magic Generator</h3>
      </div>
      <form onSubmit={handleGenerate} className="flex gap-2">
        <input
          type="text"
          placeholder="e.g. 'Cyberpunk Tokyo Rain' or 'Cozy Coffee Shop'"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 bg-white/60 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 placeholder:text-slate-400"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-3 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[44px]"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
};
