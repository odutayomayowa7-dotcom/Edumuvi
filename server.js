import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not set. Add it to .env before generating music.");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.use(express.json({ limit: "100kb" }));
app.use(express.static(__dirname));

app.post("/api/sing", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).send("GEMINI_API_KEY is not configured on the server.");
    }

    const { className, subject, topic, lyrics } = req.body || {};

    if (!className || !subject || !topic || !lyrics) {
      return res.status(400).send("className, subject, topic and lyrics are required.");
    }

    const prompt = `
Create a short, catchy educational study song for a school learning app called Edumuvi.

Student level: ${className}
Subject: ${subject}
Topic: ${topic}

Use the supplied lyrics as the words to sing. Keep the words educational and clear.
Use warm, youthful, classroom-friendly vocals, a memorable melody, light drums, piano and soft guitar.
Make it upbeat, easy to remember and suitable for students.
Do not imitate or copy any real singer or copyrighted song.

Lyrics:
${lyrics}
`;

    const interaction = await ai.interactions.create({
      model: "lyria-3-clip-preview",
      input: prompt
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return res.status(502).send("The music model did not return audio.");
    }

    res.json({
      audio: audio.data,
      mimeType: audio.mimeType || "audio/mpeg",
      lyrics: interaction.output_text || lyrics
    });
  } catch (error) {
    console.error("Music generation error:", error);
    res.status(500).send("The music service could not generate the song.");
  }
});

app.listen(PORT, () => {
  console.log(`Edumuvi is running at http://localhost:${PORT}`);
});
