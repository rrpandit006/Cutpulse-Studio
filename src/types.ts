export interface LyricLine {
  id: string;
  time: number;
  text: string;
}

export interface VideoClip {
  id: string;
  name: string;
  url: string;
  duration: number;
  thumbnail: string;
}

export interface BackgroundImage {
  id: string;
  name: string;
  url: string;
}

export interface BeatMarker {
  id: string;
  time: number;
  locked?: boolean;
}

export type LyricPosition = 'top' | 'center' | 'bottom' | 'smart-avoid';
export type FontFamily = 'sans' | 'serif' | 'mono' | 'cyber' | 'impact';
export type AnimationPreset = 'neon-pulse' | 'karaoke-fill' | 'kinetic-bounce' | 'glitch';
export type ExportProfile = 'high-fidelity' | 'mobile-optimized';

export interface ProjectStyle {
  primaryColor: string;
  secondaryColor: string;
  accentGlowColor: string;
  glitterIntensity: number;
  motionBlur: boolean;
  lyricPosition: LyricPosition;
  fontFamily: FontFamily;
  animationPreset: AnimationPreset;
}

export interface SongPreset {
  id: string;
  title: string;
  artist: string;
  genre: string;
  bpm: number;
  audioUrl?: string;
  backgroundUrl: string;
  lyrics: LyricLine[];
  beats: number[];
  style: ProjectStyle;
}
