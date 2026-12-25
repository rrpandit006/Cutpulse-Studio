/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { VideoCanvasPreview } from './components/VideoCanvasPreview';
import { AudioWaveformBeatEditor } from './components/AudioWaveformBeatEditor';
import { LyricEditor } from './components/LyricEditor';
import { StyleCustomizer } from './components/StyleCustomizer';
import { ClipTimeline } from './components/ClipTimeline';
import { ExportModal } from './components/ExportModal';
import { AILyricModal } from './components/AILyricModal';
import { SONG_PRESETS, SAMPLE_BACKGROUND_IMAGES, SAMPLE_VIDEO_CLIPS } from './data/presets';
import { SongPreset, LyricLine, ProjectStyle, VideoClip, BackgroundImage } from './types';

export default function App() {
  const [currentPreset, setCurrentPreset] = useState<SongPreset>(SONG_PRESETS[0]);
  const [lyrics, setLyrics] = useState<LyricLine[]>(SONG_PRESETS[0].lyrics);
  const [beats, setBeats] = useState<number[]>(SONG_PRESETS[0].beats);
  const [style, setStyle] = useState<ProjectStyle>(SONG_PRESETS[0].style);
  const [selectedClip, setSelectedClip] = useState<VideoClip | null>(null);
  const [fallbackImage, setFallbackImage] = useState<BackgroundImage | null>(SAMPLE_BACKGROUND_IMAGES[0]);
  const [activeClips, setActiveClips] = useState<VideoClip[]>(SAMPLE_VIDEO_CLIPS);

  const [activeTab, setActiveTab] = useState<'timeline' | 'lyrics' | 'styles' | 'clips'>('timeline');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);

  const handleSelectPreset = (preset: SongPreset) => {
    setCurrentPreset(preset);
    setLyrics(preset.lyrics);
    setBeats(preset.beats);
    setStyle(preset.style);
    setSelectedClip(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Navbar
        currentPreset={currentPreset}
        onSelectPreset={handleSelectPreset}
        onOpenExportModal={() => setIsExportOpen(true)}
        onOpenAIGenerator={() => setIsAIOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Top: Live Canvas Video Preview */}
        <div className="lg:col-span-6 sticky top-20 flex flex-col space-y-6">
          <VideoCanvasPreview
            lyrics={lyrics}
            style={style}
            selectedClip={selectedClip}
            fallbackImage={fallbackImage}
            duration={25}
          />
        </div>

        {/* Right: Feature Suites & Interactive Editors */}
        <div className="lg:col-span-6 flex flex-col space-y-6">
          {activeTab === 'timeline' && (
            <>
              <AudioWaveformBeatEditor
                beats={beats}
                setBeats={setBeats}
                lyrics={lyrics}
                duration={25}
              />
              <ClipTimeline
                selectedClip={selectedClip}
                setSelectedClip={setSelectedClip}
                fallbackImage={fallbackImage}
                setFallbackImage={setFallbackImage}
                activeClips={activeClips}
                setActiveClips={setActiveClips}
              />
            </>
          )}

          {activeTab === 'lyrics' && (
            <LyricEditor
              lyrics={lyrics}
              setLyrics={setLyrics}
              onOpenAIGenerator={() => setIsAIOpen(true)}
            />
          )}

          {activeTab === 'styles' && (
            <StyleCustomizer
              style={style}
              setStyle={setStyle}
            />
          )}

          {activeTab === 'clips' && (
            <ClipTimeline
              selectedClip={selectedClip}
              setSelectedClip={setSelectedClip}
              fallbackImage={fallbackImage}
              setFallbackImage={setFallbackImage}
              activeClips={activeClips}
              setActiveClips={setActiveClips}
            />
          )}
        </div>
      </main>

      {/* Modals */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        songTitle={currentPreset.title}
      />

      <AILyricModal
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onApplyLyrics={(newLyrics) => setLyrics(newLyrics)}
      />
    </div>
  );
}
