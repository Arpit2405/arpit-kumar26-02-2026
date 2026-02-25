import { GoogleGenAI } from "@google/genai";
import { WishRequest } from "../types";

// Initialize the Gemini API client
// Note: process.env.API_KEY is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWeddingWish = async (request: WishRequest): Promise<string> => {
  try {
    const prompt = `
      You are a wedding guestbook assistant. Write a short, memorable wedding wish (max 50 words) 
      from a guest named "${request.guestName}" who is a "${request.relationship}" to the couple (Alexandra & Christopher).
      
      Tone: ${request.tone}
      
      Do not include quotes around the text. Just the wish.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text?.trim() || "Congratulations to the happy couple!";
  } catch (error) {
    console.error("Error generating wish:", error);
    return "May your love grow stronger each and every day. Congratulations!";
  }
};