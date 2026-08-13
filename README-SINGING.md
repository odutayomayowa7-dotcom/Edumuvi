# Edumuvi AI Singing Music

This update replaces browser speech with real generated sung audio.

## Setup

1. Install Node.js.
2. Copy `.env.example` to `.env`.
3. Put your Gemini API key in `.env`:
   GEMINI_API_KEY=your_key_here
4. In this folder run:

   npm install
   npm start

5. Open:

   http://localhost:3000

Do not put the API key in `music.html` or `app.js`. Keep it on the server.

The server uses Google's Lyria 3 music generation model, which supports vocals and custom lyrics.
