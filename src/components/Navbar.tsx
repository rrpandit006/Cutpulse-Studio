import React from 'react';
import { Sparkles, Download, Music, Sliders, Film, Wand2 } from 'lucide-react';
import { SongPreset } from '../types';
import { SONG_PRESETS } from '../data/presets';

interface NavbarProps {
  currentPreset: SongPreset;
  onSelectPreset: (preset: SongPreset) => void;
  onOpenExportModal: () => void;
  onOpenAIGenerator: () => void;
  activeTab: 'timeline' | 'lyrics' | 'styles' | 'clips';
  setActiveTab: (tab: 'timeline' | 'lyrics' | 'styles' | 'clips') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPreset,
  onSelectPreset,
  onOpenExportModal,
  onOpenAIGenerator,
  activeTab,
  setActiveTab
}) => {
  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-tr from-cyan-500 via-fuchsia-500 to-amber-400 p-2.5 rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center">
          <Music className="w-6 h-6 text-slate-950 animate-pulse" />
        </div>
        <div>
          <h1 className="text-xl font-black bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-white bg-clip-text text-transparent tracking-wider">
            CUTPULSE STUDIO
          </h1>
          <p className="text-xs text-slate-400 font-medium">Pro Lyrical Video Generator & Beat Sync Suite</p>
        </div>
      </div>

      {/* Preset Selector & Nav Tabs */}
      <div className="hidden md:flex items-center space-x-2 bg-slate-950/60 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 ${
            activeTab === 'timeline' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Film className="w-3.5 h-3.5" />
          <span>Timeline & Beats</span>
        </button>
        <button
          onClick={() => setActiveTab('lyrics')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 ${
            activeTab === 'lyrics' ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Lyrics</span>
        </button>
        <button
          onClick={() => setActiveTab('styles')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 ${
            activeTab === 'styles' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Neon Styles</span>
        </button>
        <button
          onClick={() => setActiveTab('clips')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 ${
            activeTab === 'clips' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Film className="w-3.5 h-3.5" />
          <span>Backgrounds & Clips</span>
        </button>
      </div>

      <div className="flex items-center space-x-3">
        {/* Preset Dropdown */}
        <select
          value={currentPreset.id}
          onChange={(e) => {
            const found = SONG_PRESETS.find(p => p.id === e.target.value);
            if (found) onSelectPreset(found);
          }}
          className="bg-slate-950 border border-slate-700 text-xs font-medium text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-cyan-500 shadow-inner"
        >
          {SONG_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              🎵 {preset.title} ({preset.genre})
            </option>
          ))}
        </select>

        <button
          onClick={onOpenAIGenerator}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-md shadow-purple-900/30 flex items-center space-x-1.5 transition-all transform active:scale-95"
        >
          <Wand2 className="w-3.5 h-3.5 text-purple-200 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="hidden sm:inline">AI Lyrics</span>
        </button>

        <button
          onClick={onOpenExportModal}
          className="bg-gradient-to-r from-cyan-500 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl shadow-lg shadow-cyan-500/25 flex items-center space-x-1.5 transition-all transform active:scale-95"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export MP4</span>
        </button>
      </div>
    </header>
  );
};
