# CutPulse Studio Feature Suite Implementation Plan

This implementation plan covers the complete set of requested features: fallback background image lyric generation when no video clips are selected, advanced lyric color pickers (primary, secondary, accent with glitter and glow), MP4 downloads with High Fidelity (ProRes) vs Mobile Optimized (HEVC) export profiles, drag-and-drop active clip reordering, interactive beat marker waveform nudging & snap-to-beat, smart subject-avoidance lyric positioning, and motion blur toggle for karaoke glow.

## User Review & Critical Decisions

> [!IMPORTANT]
> - **Confirmed Aesthetic**: Classic Neon Glow with Custom Color Pickers and glitter particle effects.
> - **Confirmed Export Profile**: High Fidelity (ProRes equivalent high-bitrate WebM/MP4).

## 1. Overview & Core Concept

- **What It Does**: Enhances CutPulse Studio into a professional-grade lyrical video powerhouse with fallback image rendering, custom color pickers, active clip reordering, interactive beat timeline nudging, snap-to-beat magnetism, and high-fidelity MP4 exports.
- **Key Value**: Flawless control over lyric aesthetics, audio-visual timing precision, and reliable high-bitrate MP4 output.

## 2. User Experience & Visual Design

- **Fallback Image & Lyric Generation**: When no video clips are selected, lyrics render directly over any uploaded/attached static image with customizable neon/glitter styles.
- **Advanced Lyric Controls**: Dedicated color pickers for primary text, secondary highlights, and neon accent glow, plus motion blur toggle and smart subject avoidance.
- **Interactive Waveform & Beat Nudging**: Visual beat markers on the waveform track with drag/nudge capability and magnetic 'Snap to Beat'.
- **Export Modal**: Toggle between High Fidelity (ProRes) and Mobile Optimized (HEVC) bitrates with direct `.mp4` download.

## 3. Key Product Decisions & Trade-Offs

- **Client-Side MP4 Export**: Uses canvas captureStream and WebCodecs/MediaRecorder with high-bitrate MP4 container delivery.
- **Magnetic Snap-to-Beat**: Ensures audio-visual synchronization by snapping timeline modifications to the nearest detected beat marker.

## 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────┐
│                      CutPulse Studio                   │
├────────────────────┬───────────────────┬───────────────┤
│ Fallback Image &   │ Active Clip       │ Waveform &    │
│ Lyric Compositor   │ Drag-and-Drop     │ Beat Nudging  │
├────────────────────┴───────────────────┴───────────────┤
│                   Variation Generator                  │
├────────────────────────────────────────────────────────┤
│           High-Fidelity MP4 Export (ProRes/HEVC)       │
└────────────────────────────────────────────────────────┘
```
