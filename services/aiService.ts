
import { GoogleGenAI, Type } from "@google/genai";
import { DailyData } from "../types";

export const generateDailyPack = async (userName: string = "User"): Promise<DailyData> => {
  // Initialize inside the function to avoid top-level 'process is not defined' error in browsers
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const userSeed = Math.random().toString(36).substring(7);
  const today = new Date().toDateString();

  const prompt = `Generate a unique "Daily Brain Reset" pack for a user named ${userName}. 
  The pack must be unique (variation ID: ${userSeed}) and appropriate for today (${today}).
  Ensure the logic puzzles are diverse and challenging but solvable.
  Language: Bengali (বাংলা).
  
  Requirements:
  1. 5 Logic riddles with 4 options each.
  2. 1 Vocabulary word (English word with Bengali meaning and an example sentence).
  3. 1 Reflection prompt for self-growth.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            logic: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctIndex: { type: Type.INTEGER }
                },
                required: ["question", "options", "correctIndex"]
              }
            },
            vocab: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                meaning: { type: Type.STRING },
                sentence: { type: Type.STRING }
              },
              required: ["word", "meaning", "sentence"]
            },
            reflection: { type: Type.STRING }
          },
          required: ["logic", "vocab", "reflection"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return data as DailyData;
  } catch (error) {
    console.error("AI Generation failed", error);
    throw error;
  }
};
