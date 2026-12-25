import React from 'react';
import { Film, Image as ImageIcon, Check, ArrowUp, ArrowDown, Plus } from 'lucide-react';
import { VideoClip, BackgroundImage } from '../types';
import { SAMPLE_VIDEO_CLIPS, SAMPLE_BACKGROUND_IMAGES } from '../data/presets';

interface ClipTimelineProps {
  selectedClip: VideoClip | null;
  setSelectedClip: (clip: VideoClip | null) => void;
  fallbackImage: BackgroundImage | null;
  setFallbackImage: (img: BackgroundImage) => void;
  activeClips: VideoClip[];
  setActiveClips: (clips: VideoClip[]) => void;
}

export const ClipTimeline: React.FC<ClipTimelineProps> = ({
  selectedClip,
  setSelectedClip,
  fallbackImage,
  setFallbackImage,
  activeClips,
  setActiveClips
}) => {
  const moveClip = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= activeClips.length) return;
    const updated = [...activeClips];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;
    setActiveClips(updated);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <Film className="w-5 h-5 text-cyan-400" />
          <span>Active Clips & Fallback Image Compositor</span>
        </h2>
        <p className="text-xs text-slate-400">
          Reorder active sequence clips or select a static background image fallback when no video clips are active.
        </p>
      </div>

      {/* Fallback Image Selection */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
          <ImageIcon className="w-4 h-4 text-fuchsia-400" />
          <span>Static Fallback Background Images</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SAMPLE_BACKGROUND_IMAGES.map((img) => {
            const isSelected = fallbackImage?.id === img.id && !selectedClip;
            return (
              <div
                key={img.id}
                onClick={() => {
                  setFallbackImage(img);
                  setSelectedClip(null); // Clear video clip to use fallback image
                }}
                className={`group relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                  isSelected ? 'border-cyan-400 shadow-lg shadow-cyan-500/30' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <img src={img.url} alt={img.name} className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex items-end p-2">
                  <span className="text-[10px] font-bold text-white truncate">{img.name}</span>
                </div>
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-cyan-500 text-slate-950 rounded-full flex items-center justify-center font-bold text-xs shadow">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Video Clips Sequence & Reordering */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
            <Film className="w-4 h-4 text-cyan-400" />
            <span>Active Video Clips Sequence (Drag & Reorder)</span>
          </h3>
          <button
            onClick={() => {
              // Add a sample clip if not already present
              const nextClip = SAMPLE_VIDEO_CLIPS[activeClips.length % SAMPLE_VIDEO_CLIPS.length];
              setActiveClips([...activeClips, nextClip]);
            }}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold px-2.5 py-1 rounded-lg border border-slate-700 flex items-center space-x-1 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Clip</span>
          </button>
        </div>

        <div className="space-y-2">
          {activeClips.map((clip, idx) => {
            const isSelected = selectedClip?.id === clip.id;
            return (
              <div
                key={`${clip.id}-${idx}`}
                className={`bg-slate-950 border rounded-xl p-3 flex items-center justify-between transition-all ${
                  isSelected ? 'border-cyan-400 shadow-md shadow-cyan-500/20' : 'border-slate-800'
                }`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-cyan-400 text-xs font-bold flex items-center justify-center font-mono">
                    {idx + 1}
                  </span>
                  <img src={clip.thumbnail} alt={clip.name} className="w-12 h-9 rounded object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{clip.name}</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Duration: {clip.duration}s</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => moveClip(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveClip(idx, 'down')}
                    disabled={idx === activeClips.length - 1}
                    className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedClip(isSelected ? null : clip)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    {isSelected ? 'Active' : 'Select'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
