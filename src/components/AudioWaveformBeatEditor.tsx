import React, { useState } from 'react';
import { Activity, Plus, Trash2, Magnet, Play, Sliders } from 'lucide-react';
import { BeatMarker, LyricLine } from '../types';

interface AudioWaveformBeatEditorProps {
  beats: number[];
  setBeats: (beats: number[]) => void;
  lyrics: LyricLine[];
  duration: number;
}

export const AudioWaveformBeatEditor: React.FC<AudioWaveformBeatEditorProps> = ({
  beats,
  setBeats,
  lyrics,
  duration
}) => {
  const [snapToBeat, setSnapToBeat] = useState(true);
  const [bpm, setBpm] = useState(128);

  const addBeat = () => {
    const lastBeat = beats[beats.length - 1] || 0;
    const newBeat = Number((lastBeat + 0.5).toFixed(2));
    if (newBeat <= duration) {
      setBeats([...beats, newBeat].sort((a, b) => a - b));
    }
  };

  const removeBeat = (index: number) => {
    setBeats(beats.filter((_, i) => i !== index));
  };

  const autoDetectBeats = () => {
    // Generate evenly spaced beats based on current BPM
    const interval = 60 / bpm;
    const newBeats: number[] = [];
    for (let t = 0; t <= duration; t += interval) {
      newBeats.push(Number(t.toFixed(2)));
    }
    setBeats(newBeats);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <span>Waveform & Beat Timeline Nudging</span>
          </h2>
          <p className="text-xs text-slate-400">
            Precision audio beat markers. Enable Snap-to-Beat magnetism to align lyrics with acoustic drops.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSnapToBeat(!snapToBeat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              snapToBeat
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <Magnet className="w-3.5 h-3.5" />
            <span>Snap-to-Beat {snapToBeat ? 'ON' : 'OFF'}</span>
          </button>

          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <Sliders className="w-3.5 h-3.5 text-fuchsia-400" />
            <span className="text-xs text-slate-300 font-medium">BPM:</span>
            <input
              type="number"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-12 bg-transparent text-cyan-400 font-bold text-xs outline-none text-center"
            />
            <button
              onClick={autoDetectBeats}
              className="text-[10px] bg-fuchsia-500 hover:bg-fuchsia-400 text-slate-950 font-bold px-2 py-0.5 rounded-md transition-all"
            >
              Detect
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Audio Waveform Track with Beat Markers */}
      <div className="relative bg-slate-950 rounded-xl p-4 border border-slate-800 overflow-x-auto">
        <div className="h-24 w-full min-w-[700px] relative flex items-center">
          {/* Waveform bars simulation */}
          <div className="absolute inset-0 flex items-center justify-between px-2 opacity-60 pointer-events-none">
            {Array.from({ length: 75 }).map((_, i) => {
              const heightFactor = Math.sin(i * 0.3) * 0.5 + Math.cos(i * 0.1) * 0.3 + 0.8;
              const height = Math.max(10, Math.min(80, heightFactor * 50));
              const isBeatNear = beats.some(b => Math.abs(b - (i / 75) * duration) < 0.3);
              return (
                <div
                  key={i}
                  style={{ height: `${height}%` }}
                  className={`w-1.5 rounded-full transition-all ${
                    isBeatNear ? 'bg-cyan-400 shadow-sm shadow-cyan-400' : 'bg-slate-700'
                  }`}
                />
              );
            })}
          </div>

          {/* Beat Marker Pins */}
          {beats.map((beatTime, idx) => {
            const leftPercent = (beatTime / duration) * 100;
            return (
              <div
                key={idx}
                style={{ left: `${Math.min(100, Math.max(0, leftPercent))}%` }}
                className="absolute top-0 bottom-0 flex flex-col items-center group cursor-pointer"
              >
                <div className="bg-fuchsia-500 hover:bg-fuchsia-400 text-slate-950 font-black text-[10px] px-1 rounded shadow-md transform -translate-y-1 group-hover:scale-110 transition-transform">
                  B{idx + 1}
                </div>
                <div className="w-0.5 flex-1 bg-gradient-to-b from-fuchsia-500 via-cyan-400 to-transparent shadow-glow" />
                <button
                  onClick={() => removeBeat(idx)}
                  className="absolute bottom-1 opacity-0 group-hover:opacity-100 bg-red-500/80 text-white p-0.5 rounded-full transition-opacity"
                  title="Remove beat"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Timeline Axis */}
        <div className="flex justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-900">
          <span>0.0s</span>
          <span>{(duration * 0.25).toFixed(1)}s</span>
          <span>{(duration * 0.5).toFixed(1)}s</span>
          <span>{(duration * 0.75).toFixed(1)}s</span>
          <span>{duration.toFixed(1)}s</span>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-xs text-slate-400">
          Detected <span className="text-cyan-400 font-bold">{beats.length}</span> beat synchronization points across audio track.
        </p>
        <button
          onClick={addBeat}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-all"
        >
          <Plus className="w-3.5 h-3.5 text-cyan-400" />
          <span>Add Beat Marker</span>
        </button>
      </div>
    </div>
  );
};
