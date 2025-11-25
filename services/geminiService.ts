import { GoogleGenAI, Type } from "@google/genai";
import { RouteSuggestion } from "../types";

// Note: In a real app, never expose keys on the client. 
// This is for demonstration using the provided environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartRoutes = async (
  origin: string,
  destination: string
): Promise<RouteSuggestion[]> => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing. Returning mock data.");
    return MOCK_ROUTES;
  }

  try {
    const model = ai.models.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: "You are an expert public transit planner for a Brazilian metropolis. Provide realistic, optimized routes based on the user's origin and destination. Assume current traffic is moderate.",
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Plan 3 distinct routes from "${origin}" to "${destination}". 
      Include a mix of Bus, Subway, and Walking. 
      Prioritize time, then cost.
      Return valid JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              summary: { type: Type.STRING, description: "Short description like 'Via Metrô L1'" },
              duration: { type: Type.STRING, description: "Total time e.g., '45 min'" },
              cost: { type: Type.STRING, description: "Cost e.g., 'R$ 8,80'" },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    instruction: { type: Type.STRING },
                    mode: { type: Type.STRING, enum: ["walk", "bus", "subway", "train"] },
                    detail: { type: Type.STRING, description: "Line number or specific info" },
                  },
                },
              },
            },
            required: ["id", "summary", "duration", "cost", "steps"],
          },
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No data returned");
    
    return JSON.parse(jsonText) as RouteSuggestion[];

  } catch (error) {
    console.error("Gemini API Error:", error);
    return MOCK_ROUTES;
  }
};

const MOCK_ROUTES: RouteSuggestion[] = [
  {
    id: "r1",
    summary: "Mais rápida - Metrô + Ônibus",
    duration: "35 min",
    cost: "R$ 8,80",
    steps: [
      { instruction: "Caminhe até a estação", mode: "walk" },
      { instruction: "Pegue a Linha Azul", mode: "subway", detail: "L1" },
      { instruction: "Desça na Estação Luz", mode: "subway" },
      { instruction: "Integração com Ônibus 305", mode: "bus", detail: "305" },
      { instruction: "Desça no destino", mode: "walk" },
    ]
  },
  {
    id: "r2",
    summary: "Menor caminhada - Ônibus Direto",
    duration: "50 min",
    cost: "R$ 4,40",
    steps: [
      { instruction: "Caminhe até o ponto", mode: "walk" },
      { instruction: "Pegue o ônibus 412", mode: "bus", detail: "412" },
      { instruction: "Desça próximo ao destino", mode: "walk" },
    ]
  }
];