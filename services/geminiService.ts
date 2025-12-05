import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StartupIdea } from "../types";

const ideaSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    name: { type: Type.STRING },
    category: { type: Type.STRING },
    difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
    timeEstimate: { type: Type.STRING },
    techStack: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    },
    coreIdea: { type: Type.STRING },
    validation: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    },
    mvp: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    },
    stretch: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    },
    uiHint: { type: Type.STRING },
    ignitePrompt: { type: Type.STRING },
    readmeSummary: { type: Type.STRING }
  },
  required: [
    "id", "name", "category", "difficulty", "timeEstimate", 
    "techStack", "coreIdea", "validation", "mvp", 
    "stretch", "uiHint", "ignitePrompt", "readmeSummary"
  ]
};

export const generateIdea = async (): Promise<StartupIdea> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `Generate a unique, modern, and viable startup idea. 
    The idea should be practical for a solo developer or small team to build.
    It should solve a real problem.
    The response must be a valid JSON object matching the provided schema.
    Ensure 'id' is a unique UUID-like string.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ideaSchema,
        temperature: 0.8, // Slightly higher creativity for ideas
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const idea = JSON.parse(text) as StartupIdea;
    return idea;

  } catch (error) {
    console.error("Failed to generate idea:", error);
    // Fallback or re-throw depending on app needs. 
    // Here we re-throw to let the UI handle the error state.
    throw error;
  }
};
