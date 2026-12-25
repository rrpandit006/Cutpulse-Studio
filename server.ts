import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini API client if key is available
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API route to generate lyrics using Gemini
  app.post('/api/generate-lyrics', async (req, res) => {
    try {
      const { prompt, style, genre } = req.body;
      if (!ai) {
        // Fallback mock lyrics if API key is not configured
        return res.json({
          success: true,
          lyrics: [
            { time: 0.0, text: "Neon lights flashing in the night" },
            { time: 3.5, text: "Electric pulses feeling so right" },
            { time: 7.0, text: "Running fast through the digital rain" },
            { time: 10.5, text: "Nothing can hold us back again" },
            { time: 14.0, text: "Cut the pulse and watch it flow" },
            { time: 17.5, text: "Into the rhythm where we glow" }
          ]
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Write a 6-line rhythmic song lyric about "${prompt || 'cyberpunk nights'}" in a ${genre || 'synthwave'} style with ${style || 'energetic'} mood. Return ONLY a valid JSON array of objects with keys "time" (number in seconds, e.g. 0.0, 3.5, 7.0...) and "text" (string).`,
      });

      let textOutput = response.text || '';
      textOutput = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
      
      let parsedLyrics;
      try {
        parsedLyrics = JSON.parse(textOutput);
      } catch {
        const match = textOutput.match(/\[[\s\S]*\]/);
        if (match) {
          parsedLyrics = JSON.parse(match[0]);
        } else {
          throw new Error('Failed to parse Gemini lyric response as JSON');
        }
      }

      res.json({ success: true, lyrics: parsedLyrics });
    } catch (error: any) {
      console.error('Error generating lyrics:', error);
      res.status(500).json({ success: false, error: error.message || 'Internal server error' });
    }
  });

  // API route to analyze audio beats
  app.post('/api/analyze-beats', async (req, res) => {
    try {
      const { duration = 30, bpm = 120 } = req.body;
      const beatInterval = 60 / bpm;
      const beats: number[] = [];
      for (let t = 0; t < duration; t += beatInterval) {
        beats.push(Number(t.toFixed(2)));
      }
      res.json({ success: true, bpm, beats });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CutPulse Studio server running at http://localhost:${PORT}`);
  });
}

startServer();
