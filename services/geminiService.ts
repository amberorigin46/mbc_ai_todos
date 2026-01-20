
import { GoogleGenAI, Type } from "@google/genai";
import { AISuggestion } from "../types";

export const getTaskBreakdown = async (taskTitle: string): Promise<AISuggestion | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `이 할 일을 실행 가능한 세부 단계로 나누고 짧은 생산성 팁을 제공해줘: "${taskTitle}". 반드시 한국어로 답변해줘.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '주요 작업을 완료하기 위한 3-5개의 세부 단계'
            },
            reasoning: {
              type: Type.STRING,
              description: '짧은 생산성 팁 또는 조언'
            },
            estimatedTime: {
              type: Type.STRING,
              description: '전체 작업을 완료하는 데 예상되는 시간'
            }
          },
          required: ["subtasks", "reasoning", "estimatedTime"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim()) as AISuggestion;
    }
    return null;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
