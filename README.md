# Edumuvi Competition Build

## What was fixed
- JSS1/JSS2/JSS3 and SS1/SS2/SS3 now have class-specific topic lists.
- SS departments remain separate: Science, Arts and Commercial.
- Selection is stored consistently in `edumuvi_selection_v3`.
- Music selection uses Class + Subject + Topic first, with a flat-file fallback.
- The Number Bases MP3 is included at `music/JSS1/Mathematics/Number Bases.mp3`.
- The Music page's test button opens the existing `quiz.html` for the selected topic.
- Student/classroom image links are included in the landing page, class cards, registration profile choice and dashboard.
- Quiz/progress records include class information so identical topic names do not mix between classes.

## Add more music
Preferred structure:

`music/JSS1/Mathematics/Number Bases.mp3`
`music/JSS1/Mathematics/Fractions.mp3`
`music/JSS2/Mathematics/Fractions.mp3`
`music/SS1/Science/Mathematics/whatever.mp3`

The Music page first checks `music/<class>/<subject>/<topic>.mp3` and then falls back to `music/<topic>.mp3`.

## Run
For the normal static prototype, open `index.html` with a local server.
For the AI singing server, use the existing Node setup and keep the Gemini API key only in `.env`.

## Student image sources
The UI uses educational/student photos from Unsplash. Replace the URLs in `app.js` and the HTML pages with your own school-approved images if desired.
