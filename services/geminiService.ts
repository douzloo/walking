import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateProductDescription = async (productName: string, features: string): Promise<string> => {
  if (!ai) return "AI service unavailable. Please check API key.";

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Write a short, punchy, and exciting marketing description (max 50 words) for a sneaker named "${productName}". Key features: ${features}. Tone: Premium, Urban, energetic.`;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not generate description at this time.";
  }
};

export const getStylingAdvice = async (productName: string, query: string): Promise<string> => {
  if (!ai) return "AI service unavailable.";

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `You are a professional fashion stylist for a premium sneaker brand "Walkin". 
    The user is looking at the shoe: "${productName}".
    User question: "${query}"
    Provide a helpful, stylish, and brief answer (max 3 sentences) on how to wear it or what it's good for.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the fashion mainframe right now.";
  }
};
