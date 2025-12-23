import { GoogleGenAI, Type } from "@google/genai";
import { GradientData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface AIResponse {
  startColor: string;
  endColor: string;
  angle: number;
  name: string;
}

export const generateGradientFromMood = async (mood: string): Promise<GradientData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a beautiful 2-color hex gradient based on this description/mood: "${mood}". The colors should be aesthetically pleasing and match the vibe.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            startColor: { type: Type.STRING, description: "Hex code for start color (e.g. #FF0000)" },
            endColor: { type: Type.STRING, description: "Hex code for end color (e.g. #0000FF)" },
            angle: { type: Type.INTEGER, description: "Angle in degrees (0-360)" },
            name: { type: Type.STRING, description: "A creative name for this gradient" }
          },
          required: ["startColor", "endColor", "angle", "name"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");
    
    const rawData = JSON.parse(jsonText) as AIResponse;
    
    // Map AI response to GradientData structure
    return {
      type: 'linear',
      angle: rawData.angle,
      stops: [
        { id: '1', color: rawData.startColor, position: 0 },
        { id: '2', color: rawData.endColor, position: 100 }
      ],
      name: rawData.name
    };

  } catch (error) {
    console.error("Error generating gradient:", error);
    // Fallback if AI fails - must match GradientData interface
    return {
      type: 'linear',
      angle: 90,
      stops: [
        { id: '1', color: "#ff9a9e", position: 0 },
        { id: '2', color: "#fecfef", position: 100 }
      ],
      name: "Fallback Pink"
    };
  }
};