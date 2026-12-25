import { SongPreset } from '../types';

export const SONG_PRESETS: SongPreset[] = [
  {
    id: 'cyberpunk-anthem',
    title: 'Neon Overdrive',
    artist: 'CYBERPULSE',
    genre: 'Synthwave',
    bpm: 128,
    backgroundUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop',
    lyrics: [
      { id: 'l1', time: 0.0, text: 'Neon lights flashing in the rainy street' },
      { id: 'l2', time: 3.2, text: 'Synthetic hearts beating to the synth beat' },
      { id: 'l3', time: 6.8, text: 'Running through the grid with no looking back' },
      { id: 'l4', time: 10.1, text: 'Charging up the pulse on a fast track' },
      { id: 'l5', time: 13.5, text: 'We are the future awakening tonight' },
      { id: 'l6', time: 17.0, text: 'Glowing in the shadows of the cyber light' }
    ],
    beats: [0.0, 0.47, 0.94, 1.41, 1.88, 2.35, 2.82, 3.29, 3.76, 4.23, 4.7, 5.17, 5.64, 6.11, 6.58, 7.05, 7.52, 7.99, 8.46, 8.93, 9.4, 9.87, 10.34, 10.81, 11.28, 11.75, 12.22, 12.69, 13.16, 13.63, 14.1, 14.57, 15.04, 15.51, 15.98, 16.45, 16.92, 17.39, 17.86, 18.33],
    style: {
      primaryColor: '#00f0ff',
      secondaryColor: '#ff007f',
      accentGlowColor: '#7928ca',
      glitterIntensity: 85,
      motionBlur: true,
      lyricPosition: 'center',
      fontFamily: 'cyber',
      animationPreset: 'neon-pulse'
    }
  },
  {
    id: 'lofi-sunset',
    title: 'Midnight Rain',
    artist: 'Aura Chill',
    genre: 'Lo-Fi',
    bpm: 85,
    backgroundUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    lyrics: [
      { id: 'l1', time: 0.0, text: 'Coffee cups and rainy window panes' },
      { id: 'l2', time: 4.5, text: 'Memories floating through quiet lanes' },
      { id: 'l3', time: 9.0, text: 'Relax your mind and let the friction fade' },
      { id: 'l4', time: 13.5, text: 'In the peaceful universe we made' }
    ],
    beats: [0.0, 0.71, 1.41, 2.12, 2.82, 3.53, 4.24, 4.94, 5.65, 6.35, 7.06, 7.76, 8.47, 9.18, 9.88, 10.59, 11.29, 12.0, 12.71, 13.41, 14.12, 14.82, 15.53, 16.24],
    style: {
      primaryColor: '#ffb3ba',
      secondaryColor: '#bae1ff',
      accentGlowColor: '#ffffba',
      glitterIntensity: 40,
      motionBlur: false,
      lyricPosition: 'bottom',
      fontFamily: 'sans',
      animationPreset: 'karaoke-fill'
    }
  },
  {
    id: 'edm-drop',
    title: 'Supernova',
    artist: 'Vortex',
    genre: 'EDM / Electro',
    bpm: 140,
    backgroundUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop',
    lyrics: [
      { id: 'l1', time: 0.0, text: 'STAND BY FOR THE DROP' },
      { id: 'l2', time: 2.5, text: 'ENERGY RISING TO THE PEAK' },
      { id: 'l3', time: 5.0, text: 'BREAK THE SOUNDBARRIER' },
      { id: 'l4', time: 7.5, text: 'LET GO AND FEEL THE BASS' }
    ],
    beats: [0.0, 0.43, 0.86, 1.29, 1.71, 2.14, 2.57, 3.0, 3.43, 3.86, 4.29, 4.71, 5.14, 5.57, 6.0, 6.43, 6.86, 7.29, 7.71, 8.14],
    style: {
      primaryColor: '#39ff14',
      secondaryColor: '#ff073a',
      accentGlowColor: '#ffe600',
      glitterIntensity: 100,
      motionBlur: true,
      lyricPosition: 'smart-avoid',
      fontFamily: 'impact',
      animationPreset: 'glitch'
    }
  }
];

export const SAMPLE_BACKGROUND_IMAGES = [
  { id: 'bg1', name: 'Cyber City Rain', url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop' },
  { id: 'bg2', name: 'Neon Alleyway', url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop' },
  { id: 'bg3', name: 'Concert Laser Show', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop' },
  { id: 'bg4', name: 'Cosmic Nebula', url: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200&auto=format&fit=crop' },
  { id: 'bg5', name: 'Retro Sunset Grid', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop' },
];

export const SAMPLE_VIDEO_CLIPS = [
  { id: 'clip1', name: 'Cybernetic Pulse Loop', url: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31934-large.mp4', duration: 10, thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=300&auto=format&fit=crop' },
  { id: 'clip2', name: 'Neon Tunnel Loop', url: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-tunnel-with-neon-lights-41566-large.mp4', duration: 12, thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=300&auto=format&fit=crop' },
  { id: 'clip3', name: 'Equalizer Waves', url: 'https://assets.mixkit.co/videos/preview/mixkit-equalizer-music-beat-background-42177-large.mp4', duration: 15, thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop' }
];
