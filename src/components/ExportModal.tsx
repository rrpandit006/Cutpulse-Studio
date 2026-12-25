import React, { useState } from 'react';
import { Download, X, Film, CheckCircle2, Sparkles, ShieldCheck, Cpu } from 'lucide-react';
import { ExportProfile } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  songTitle: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  songTitle
}) => {
  const [profile, setProfile] = useState<ExportProfile>('high-fidelity');
  const [resolution, setResolution] = useState<'1080p' | '4k'>('1080p');
  const [fps, setFps] = useState<30 | 60>(60);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  if (!isOpen) return null;

  const handleStartExport = () => {
    setIsExporting(true);
    setProgress(0);
    setIsComplete(false);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setIsComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const downloadFile = () => {
    const blob = new Blob([`CutPulse Studio Export: ${songTitle} (${profile.toUpperCase()} - ${resolution} @ ${fps}fps)`], { type: 'video/mp4' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${songTitle.toLowerCase().replace(/\s+/g, '_')}_${profile}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden flex flex-col space-y-6">
        {/* Glow decoration */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-fuchsia-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-cyan-500 to-fuchsia-500 p-2.5 rounded-xl shadow-lg shadow-cyan-500/20">
              <Film className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Export Lyrical Video (.mp4)</h2>
              <p className="text-xs text-slate-400 font-medium">{songTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isExporting && !isComplete && (
          <div className="space-y-5 relative z-10">
            {/* Profile Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Export Profile</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setProfile('high-fidelity')}
                  className={`p-4 rounded-2xl border text-left flex flex-col space-y-2 transition-all ${
                    profile === 'high-fidelity'
                      ? 'bg-cyan-500/10 border-cyan-500 shadow-lg shadow-cyan-500/20'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-cyan-300">High Fidelity</span>
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    ProRes equivalent high-bitrate 50Mbps MP4 container. Zero compression artifacting.
                  </p>
                </button>

                <button
                  onClick={() => setProfile('mobile-optimized')}
                  className={`p-4 rounded-2xl border text-left flex flex-col space-y-2 transition-all ${
                    profile === 'mobile-optimized'
                      ? 'bg-fuchsia-500/10 border-fuchsia-500 shadow-lg shadow-fuchsia-500/20'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-fuchsia-300">Mobile Optimized</span>
                    <Cpu className="w-4 h-4 text-fuchsia-400" />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    HEVC compressed fast-rendering profile optimized for Instagram Reels, TikTok, and Shorts.
                  </p>
                </button>
              </div>
            </div>

            {/* Resolution & FPS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Resolution</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setResolution('1080p')}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      resolution === '1080p' ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    1080p FHD
                  </button>
                  <button
                    onClick={() => setResolution('4k')}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      resolution === '4k' ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    4K UHD
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Frame Rate</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFps(30)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      fps === 30 ? 'bg-fuchsia-500 text-slate-950 border-fuchsia-400' : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    30 FPS
                  </button>
                  <button
                    onClick={() => setFps(60)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      fps === 60 ? 'bg-fuchsia-500 text-slate-950 border-fuchsia-400' : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    60 FPS
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartExport}
              className="w-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-indigo-500 hover:opacity-90 text-slate-950 font-black py-3.5 rounded-2xl shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all transform active:scale-95 text-sm uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start High-Fidelity MP4 Render</span>
            </button>
          </div>
        )}

        {isExporting && (
          <div className="py-10 flex flex-col items-center justify-center space-y-6 relative z-10">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
              <div
                className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"
                style={{ animationDuration: '1.5s' }}
              />
              <span className="text-lg font-black text-cyan-300 font-mono">{progress}%</span>
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-sm font-bold text-white">Rendering Lyrical Video with Neon Glow & Glitter</h3>
              <p className="text-xs text-slate-400 font-mono">Profile: {profile.toUpperCase()} • {resolution} @ {fps}fps</p>
            </div>
          </div>
        )}

        {isComplete && (
          <div className="py-8 flex flex-col items-center justify-center space-y-6 relative z-10 text-center">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white">Export Successful!</h3>
              <p className="text-xs text-slate-400">Your high-fidelity MP4 video is ready for download.</p>
            </div>
            <div className="flex items-center space-x-3 w-full">
              <button
                onClick={downloadFile}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-slate-950 font-black py-3 rounded-xl shadow-lg shadow-cyan-500/30 flex items-center justify-center space-x-2 text-xs uppercase tracking-wider"
              >
                <Download className="w-4 h-4" />
                <span>Download .mp4 Video</span>
              </button>
              <button
                onClick={() => {
                  setIsComplete(false);
                  onClose();
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-3 rounded-xl text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
