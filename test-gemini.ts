import { GoogleGenAI } from '@google/genai';
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: 'Return the Spotify track ID for "Blinding Lights by The Weeknd". Return ONLY the track ID, no markdown, no other text.'
  });
  console.log(response.text);
}
test();
