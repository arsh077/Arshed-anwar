
import { GoogleGenAI, Type } from "@google/genai";
import { TriageResponse, LegalDomain } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAITriage = async (userInput: string): Promise<TriageResponse> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following legal issue and categorize it. Provide a summary and recommendations. Issue: "${userInput}"`,
    config: {
      systemInstruction: `You are a legal intake assistant for a legal aid platform. 
      Categorize the input into one of these domains: ${Object.values(LegalDomain).join(', ')}.
      Assess urgency (Low, Medium, High). 
      Provide a concise 2-sentence summary.
      List 3 recommended immediate steps.
      Provide 2 specific follow-up questions to help a lawyer understand the situation better.
      DO NOT give specific legal advice, only procedural guidance.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          domain: { type: Type.STRING, enum: Object.values(LegalDomain) },
          urgency: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          summary: { type: Type.STRING },
          recommendedActions: { type: Type.ARRAY, items: { type: Type.STRING } },
          followUpQuestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["domain", "urgency", "summary", "recommendedActions", "followUpQuestions"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as TriageResponse;
};
