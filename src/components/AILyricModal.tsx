import React, { useState } from 'react';
import { Sparkles, X, Wand2, Check } from 'lucide-react';
import { LyricLine } from '../types';

interface AILyricModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyLyrics: (lyrics: LyricLine[]) => void;
}

export const AILyricModal: React.FC<AILyricModalProps> = ({
  isOpen,
  onClose,
  onApplyLyrics
}) => {
  const [prompt, setPrompt] = useState('Cyberpunk street racing under neon rain');
  const [genre, setGenre] = useState('Synthwave');
  const [style, setStyle] = useState('Energetic & Rhythmic');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [generated, setGenerated] = useState<LyricLine[] | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/generate-lyrics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, genre, style })
      });
      const data = await res.json();
      if (data.success && data.lyrics) {
        setGenerated(data.lyrics);
      } else {
        setError(data.error || 'Failed to generate lyrics');
      }
    } catch (err: any) {
      setError(err.message || 'Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden flex flex-col space-y-6">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-purple-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-purple-900/30">
              <Wand2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Gemini AI Lyric Assistant</h2>
              <p className="text-xs text-slate-400 font-medium">Generate synchronized rhythmic song lyrics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 relative z-10">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Topic / Vibe Description</label>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-purple-500"
              placeholder="e.g. Midnight drive through cyberpunk neon alleyways"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Genre</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500"
              >
                <option value="Synthwave">Synthwave / Cyberpunk</option>
                <option value="Lo-Fi">Lo-Fi Chill</option>
                <option value="EDM">EDM / Electro</option>
                <option value="Hip Hop">Hip Hop / Trap</option>
                <option value="Pop">Pop Anthem</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Vibe / Mood</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500"
              >
                <option value="Energetic & Rhythmic">Energetic & Rhythmic</option>
                <option value="Melancholic & Moody">Melancholic & Moody</option>
                <option value="Hype & Fast">Hype & Fast</option>
                <option value="Chill & Relaxed">Chill & Relaxed</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-fuchsia-600 hover:opacity-90 text-white font-black py-3 rounded-xl shadow-lg shadow-purple-900/30 flex items-center justify-center space-x-2 transition-all text-xs uppercase tracking-wider disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Generating Lyrics with Gemini...' : 'Generate AI Lyrics'}</span>
          </button>

          {error && <p className="text-xs text-red-400 text-center">{error}</p>}

          {generated && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 max-h-56 overflow-y-auto">
              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider">Preview Generated Lyrics:</h4>
              <div className="space-y-2">
                {generated.map((l, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs bg-slate-900 p-2 rounded-lg">
                    <span className="text-cyan-400 font-mono font-bold">{l.time}s</span>
                    <span className="text-slate-200 flex-1 ml-3">{l.text}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  onApplyLyrics(generated);
                  onClose();
                }}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-2.5 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all shadow-md shadow-cyan-500/20"
              >
                <Check className="w-4 h-4" />
                <span>Apply to Project</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
