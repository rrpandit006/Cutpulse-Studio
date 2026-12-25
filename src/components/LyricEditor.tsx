import React, { useState } from 'react';
import { Sparkles, Plus, Trash2, Clock, AlignLeft, Wand2 } from 'lucide-react';
import { LyricLine } from '../types';

interface LyricEditorProps {
  lyrics: LyricLine[];
  setLyrics: (lyrics: LyricLine[]) => void;
  onOpenAIGenerator: () => void;
}

export const LyricEditor: React.FC<LyricEditorProps> = ({
  lyrics,
  setLyrics,
  onOpenAIGenerator
}) => {
  const [newText, setNewText] = useState('');
  const [newTime, setNewTime] = useState(0);

  const addLyricLine = () => {
    if (!newText.trim()) return;
    const newItem: LyricLine = {
      id: `l_${Date.now()}`,
      time: Number(newTime.toFixed(2)),
      text: newText.trim()
    };
    setLyrics([...lyrics, newItem].sort((a, b) => a.time - b.time));
    setNewText('');
    setNewTime(Number((newTime + 3).toFixed(2)));
  };

  const updateLine = (id: string, field: keyof LyricLine, value: any) => {
    setLyrics(
      lyrics.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  };

  const removeLine = (id: string) => {
    setLyrics(lyrics.filter((l) => l.id !== id));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <AlignLeft className="w-5 h-5 text-fuchsia-400" />
            <span>Interactive Lyric Synchronizer</span>
          </h2>
          <p className="text-xs text-slate-400">
            Define precise timestamp cues and lyric text. Powered by Gemini AI or manual timing.
          </p>
        </div>

        <button
          onClick={onOpenAIGenerator}
          className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md shadow-purple-900/30 flex items-center space-x-1.5 transition-all"
        >
          <Wand2 className="w-3.5 h-3.5 animate-pulse" />
          <span>Generate with Gemini AI</span>
        </button>
      </div>

      {/* Add New Lyric Input Bar */}
      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Clock className="w-4 h-4 text-cyan-400" />
          <input
            type="number"
            step={0.1}
            min={0}
            value={newTime}
            onChange={(e) => setNewTime(parseFloat(e.target.value) || 0)}
            className="w-20 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-cyan-300 font-mono text-center outline-none focus:border-cyan-500"
            placeholder="Time (s)"
          />
          <span className="text-xs text-slate-400">sec</span>
        </div>

        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addLyricLine()}
          placeholder="Enter lyric line text..."
          className="flex-1 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-fuchsia-500"
        />

        <button
          onClick={addLyricLine}
          className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg transition-all flex items-center justify-center space-x-1 shadow-md shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Line</span>
        </button>
      </div>

      {/* Lyric Lines List */}
      <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
        {lyrics.map((line, idx) => (
          <div
            key={line.id}
            className="bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 rounded-xl p-3 flex items-center space-x-3 transition-all"
          >
            <span className="w-6 h-6 rounded-full bg-slate-800 text-cyan-400 text-[10px] font-bold flex items-center justify-center font-mono">
              {idx + 1}
            </span>

            <div className="flex items-center space-x-1.5">
              <input
                type="number"
                step={0.1}
                min={0}
                value={line.time}
                onChange={(e) => updateLine(line.id, 'time', parseFloat(e.target.value) || 0)}
                className="w-16 bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-xs rounded-lg px-2 py-1 text-center outline-none focus:border-cyan-500"
              />
              <span className="text-[10px] text-slate-500 font-mono">s</span>
            </div>

            <input
              type="text"
              value={line.text}
              onChange={(e) => updateLine(line.id, 'text', e.target.value)}
              className="flex-1 bg-slate-900/60 border border-slate-800 text-white text-xs rounded-lg px-3 py-1.5 outline-none focus:border-fuchsia-500"
            />

            <button
              onClick={() => removeLine(line.id)}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
              title="Delete line"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
