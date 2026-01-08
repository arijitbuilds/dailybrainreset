
import { GoogleGenAI, Type } from "@google/genai";
import { DailyData } from "../types";

export const generateDailyPack = async (userName: string = "User"): Promise<DailyData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  // Generating a highly unique seed for this specific session/user
  const userSeed = Math.random().toString(36).substring(2) + Date.now().toString(36);
  const today = new Date().toLocaleDateString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  // Explicitly asking for unique, non-repetitive content using the seed as a creative trigger
  const prompt = `You are a creative puzzle master. Your task is to generate a unique "Daily Brain Reset" pack for a user named ${userName}.
  
  CONTEXT:
  - Today is: ${today}
  - Unique Variation ID: ${userSeed} (Use this to ensure the logic puzzles are different from any previous ones).
  - Language: Bengali (বাংলা).
  
  CONTENT REQUIREMENTS:
  1. 5 Brand-new Logic Riddles (ধাঁধা): They must be diverse (some mathematical, some wordplay, some situational). Each riddle must have 4 options and 1 correct answer.
  2. 1 Vocabulary Word: A slightly sophisticated English word with its Bengali meaning and a practical example sentence in Bengali.
  3. 1 Reflection Prompt: A deep, self-growth oriented question that encourages the user to think about their life or goals.
  
  CRITICAL RULE: DO NOT use common riddles like 'electric train smoke' or 'father's sons names'. Create or adapt fresh, high-quality puzzles.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.9, // Increased temperature for higher creativity and variety
        topP: 0.95,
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
    console.error("AI Generation failed, using local fallback pool", error);
    throw error;
  }
};
