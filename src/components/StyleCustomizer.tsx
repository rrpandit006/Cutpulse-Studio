import React from 'react';
import { Sliders, Sparkles, Palette, Type, Layout, Zap } from 'lucide-react';
import { ProjectStyle, LyricPosition, FontFamily, AnimationPreset } from '../types';

interface StyleCustomizerProps {
  style: ProjectStyle;
  setStyle: (style: ProjectStyle) => void;
}

export const StyleCustomizer: React.FC<StyleCustomizerProps> = ({
  style,
  setStyle
}) => {
  const updateStyle = (key: keyof ProjectStyle, value: any) => {
    setStyle({ ...style, [key]: value });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <Palette className="w-5 h-5 text-purple-400" />
          <span>Advanced Neon & Glitter Aesthetics</span>
        </h2>
        <p className="text-xs text-slate-400">
          Customize neon glow colors, particle glitter density, motion blur, and cinematic font kinetics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Primary Text Color */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Primary Text Color</span>
            <span className="font-mono text-[10px] text-cyan-400">{style.primaryColor}</span>
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={style.primaryColor}
              onChange={(e) => updateStyle('primaryColor', e.target.value)}
              className="w-10 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-700"
            />
            <input
              type="text"
              value={style.primaryColor}
              onChange={(e) => updateStyle('primaryColor', e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-cyan-300 font-mono outline-none"
            />
          </div>
        </div>

        {/* Secondary Highlight Color */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Secondary Highlight</span>
            <span className="font-mono text-[10px] text-fuchsia-400">{style.secondaryColor}</span>
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={style.secondaryColor}
              onChange={(e) => updateStyle('secondaryColor', e.target.value)}
              className="w-10 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-700"
            />
            <input
              type="text"
              value={style.secondaryColor}
              onChange={(e) => updateStyle('secondaryColor', e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-fuchsia-300 font-mono outline-none"
            />
          </div>
        </div>

        {/* Accent Neon Glow Color */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Neon Accent Glow</span>
            <span className="font-mono text-[10px] text-purple-400">{style.accentGlowColor}</span>
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={style.accentGlowColor}
              onChange={(e) => updateStyle('accentGlowColor', e.target.value)}
              className="w-10 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-700"
            />
            <input
              type="text"
              value={style.accentGlowColor}
              onChange={(e) => updateStyle('accentGlowColor', e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-purple-300 font-mono outline-none"
            />
          </div>
        </div>
      </div>

      {/* Glitter & Motion Blur controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-fuchsia-400" />
              <span>Glitter Particle Intensity</span>
            </label>
            <span className="text-xs font-mono font-bold text-fuchsia-400">{style.glitterIntensity}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={style.glitterIntensity}
            onChange={(e) => updateStyle('glitterIntensity', Number(e.target.value))}
            className="w-full accent-fuchsia-500 bg-slate-900 h-2 rounded-lg cursor-pointer"
          />
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Zap className="w-5 h-5 text-cyan-400" />
            <div>
              <h4 className="text-xs font-bold text-white">Karaoke Motion Blur</h4>
              <p className="text-[10px] text-slate-400">Cinematic trail glow on kinetic lyric movement</p>
            </div>
          </div>
          <button
            onClick={() => updateStyle('motionBlur', !style.motionBlur)}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              style.motionBlur ? 'bg-cyan-500' : 'bg-slate-800'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-slate-950 transition-transform ${
                style.motionBlur ? 'transform translate-x-6' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Font Family & Smart Layout Positioning */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center space-x-2">
            <Type className="w-4 h-4 text-cyan-400" />
            <span>Kinetic Typography Font</span>
          </label>
          <select
            value={style.fontFamily}
            onChange={(e) => updateStyle('fontFamily', e.target.value as FontFamily)}
            className="bg-slate-900 border border-slate-700 text-xs text-white rounded-lg px-3 py-2 outline-none focus:border-cyan-500"
          >
            <option value="cyber">Cyberpunk Orbitron</option>
            <option value="impact">Heavy Impact</option>
            <option value="sans">Modern Sans</option>
            <option value="mono">Terminal Mono</option>
            <option value="serif">Classic Serif</option>
          </select>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center space-x-2">
            <Layout className="w-4 h-4 text-fuchsia-400" />
            <span>Smart Subject-Avoidance Positioning</span>
          </label>
          <select
            value={style.lyricPosition}
            onChange={(e) => updateStyle('lyricPosition', e.target.value as LyricPosition)}
            className="bg-slate-900 border border-slate-700 text-xs text-white rounded-lg px-3 py-2 outline-none focus:border-fuchsia-500"
          >
            <option value="smart-avoid">Smart Subject Avoidance (Auto)</option>
            <option value="bottom">Lower Third (Bottom)</option>
            <option value="center">Center Stage</option>
            <option value="top">Upper Header (Top)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
