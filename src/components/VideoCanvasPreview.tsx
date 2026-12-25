import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, Sparkles, Film, Image as ImageIcon } from 'lucide-react';
import { LyricLine, ProjectStyle, VideoClip, BackgroundImage } from '../types';

interface VideoCanvasPreviewProps {
  lyrics: LyricLine[];
  style: ProjectStyle;
  selectedClip: VideoClip | null;
  fallbackImage: BackgroundImage | null;
  duration?: number;
}

interface GlitterParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  color: string;
}

export const VideoCanvasPreview: React.FC<VideoCanvasPreviewProps> = ({
  lyrics,
  style,
  selectedClip,
  fallbackImage,
  duration = 20
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [imgLoaded, setImgLoaded] = useState<HTMLImageElement | null>(null);

  // Load fallback background image
  useEffect(() => {
    const imageUrl = fallbackImage?.url || 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop';
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;
    img.onload = () => setImgLoaded(img);
  }, [fallbackImage]);

  // Animation loop & playback timer
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const render = (now: number) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + delta;
          if (next >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawScene(ctx, canvas.width, canvas.height, currentTime);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, currentTime, duration, lyrics, style, selectedClip, imgLoaded]);

  // Particles generator for glitter effect
  const particlesRef = useRef<GlitterParticle[]>([]);
  useEffect(() => {
    const count = Math.floor((style.glitterIntensity / 100) * 60);
    const particles: GlitterParticle[] = [];
    const colors = [style.primaryColor, style.secondaryColor, style.accentGlowColor, '#ffffff'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 1280,
        y: Math.random() * 720,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 40,
        speedY: (Math.random() - 0.5) * 40 - 20,
        alpha: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    particlesRef.current = particles;
  }, [style.glitterIntensity, style.primaryColor, style.secondaryColor, style.accentGlowColor]);

  const drawScene = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Background (Video clip or Fallback Image)
    if (selectedClip && videoRef.current && videoRef.current.readyState >= 2) {
      try {
        ctx.drawImage(videoRef.current, 0, 0, width, height);
      } catch {
        if (imgLoaded) ctx.drawImage(imgLoaded, 0, 0, width, height);
      }
    } else if (imgLoaded) {
      ctx.drawImage(imgLoaded, 0, 0, width, height);
    } else {
      // Gradient fallback
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    // Dark gradient cinematic vignette
    const vignette = ctx.createRadialGradient(width / 2, height / 2, width * 0.3, width / 2, height / 2, width * 0.7);
    vignette.addColorStop(0, 'rgba(0,0,0,0.2)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Glitter Particles
    if (style.glitterIntensity > 0) {
      ctx.save();
      particlesRef.current.forEach((p) => {
        p.x += (p.speedX * 0.016);
        p.y += (p.speedY * 0.016);
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.globalAlpha = p.alpha * (Math.sin(time * 5 + p.x) * 0.3 + 0.7);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    // 3. Find Active Lyric Line
    const activeLyric = lyrics.reduce((prev, curr) => {
      if (time >= curr.time) {
        return curr;
      }
      return prev;
    }, lyrics[0]);

    if (activeLyric) {
      ctx.save();

      // Font family mapping
      let fontFamilyStr = 'sans-serif';
      if (style.fontFamily === 'cyber') fontFamilyStr = 'Orbitron, sans-serif';
      if (style.fontFamily === 'impact') fontFamilyStr = 'Impact, sans-serif';
      if (style.fontFamily === 'mono') fontFamilyStr = 'Courier New, monospace';
      if (style.fontFamily === 'serif') fontFamilyStr = 'Georgia, serif';

      const fontSize = style.fontFamily === 'impact' ? 62 : 48;
      ctx.font = `900 ${fontSize}px ${fontFamilyStr}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Position mapping with smart-avoidance
      let posY = height * 0.75;
      if (style.lyricPosition === 'top') posY = height * 0.25;
      if (style.lyricPosition === 'center') posY = height * 0.5;
      if (style.lyricPosition === 'smart-avoid') {
        // Shift slightly based on time oscillation or upper third
        posY = height * 0.35 + Math.sin(time * 2) * 20;
      }

      const posX = width / 2;

      // Motion Blur simulation
      if (style.motionBlur) {
        ctx.shadowColor = style.accentGlowColor;
        ctx.shadowBlur = 35;
        ctx.fillStyle = style.secondaryColor;
        ctx.fillText(activeLyric.text, posX + 4, posY + 2);
      }

      // Neon Glow Outer Shadow
      ctx.shadowColor = style.accentGlowColor;
      ctx.shadowBlur = 25;
      ctx.lineWidth = 6;
      ctx.strokeStyle = style.secondaryColor;
      ctx.strokeText(activeLyric.text, posX, posY);

      // Main Text Fill
      ctx.fillStyle = style.primaryColor;
      ctx.shadowColor = style.primaryColor;
      ctx.shadowBlur = 15;
      ctx.fillText(activeLyric.text, posX, posY);

      // Inner white core highlight for maximum neon crispness
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 5;
      ctx.fillText(activeLyric.text, posX, posY);

      ctx.restore();
    }
  };

  const formatTimecode = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const millis = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${millis.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* Hidden video element for clips */}
      {selectedClip && (
        <video
          ref={videoRef}
          src={selectedClip.url}
          loop
          muted={isMuted}
          playsInline
          autoPlay={isPlaying}
          className="hidden"
        />
      )}

      {/* Canvas Viewport */}
      <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          className="w-full h-full object-contain"
        />

        {/* Floating Badges */}
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <span className="bg-slate-900/80 backdrop-blur-md text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1.5 shadow-lg">
            {selectedClip ? <Film className="w-3.5 h-3.5" /> : <ImageIcon className="w-3.5 h-3.5" />}
            <span>{selectedClip ? selectedClip.name : (fallbackImage?.name || 'Fallback Image')}</span>
          </span>
          {style.glitterIntensity > 0 && (
            <span className="bg-slate-900/80 backdrop-blur-md text-fuchsia-400 border border-fuchsia-500/30 px-2.5 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg">
              <Sparkles className="w-3 h-3" />
              <span>Glitter {style.glitterIntensity}%</span>
            </span>
          )}
        </div>

        {/* Center play button overlay on pause */}
        {!isPlaying && (
          <button
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all opacity-90 group-hover:opacity-100"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 flex items-center justify-center shadow-2xl shadow-cyan-500/50 transform transition-transform hover:scale-110">
              <Play className="w-8 h-8 text-slate-950 fill-slate-950 ml-1" />
            </div>
          </button>
        )}
      </div>

      {/* Playback Control Bar */}
      <div className="bg-slate-900/95 border-t border-slate-800 px-4 py-3 flex items-center space-x-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center font-bold transition-all shadow-md shadow-cyan-500/20"
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-slate-950" /> : <Play className="w-5 h-5 fill-slate-950 ml-0.5" />}
        </button>

        <button
          onClick={() => setCurrentTime(0)}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          title="Rewind to start"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <div className="text-xs font-mono font-bold text-cyan-400 min-w-[75px]">
          {formatTimecode(currentTime)} / {formatTimecode(duration)}
        </div>

        {/* Timeline Scrub Bar */}
        <div className="flex-1 relative flex items-center">
          <input
            type="range"
            min={0}
            max={duration}
            step={0.01}
            value={currentTime}
            onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />
        </div>

        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
        </button>

        <button
          onClick={() => {
            if (canvasRef.current) {
              if (!document.fullscreenElement) {
                canvasRef.current.requestFullscreen().catch(() => {});
              } else {
                document.exitFullscreen().catch(() => {});
              }
            }
          }}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors hidden sm:block"
          title="Fullscreen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
