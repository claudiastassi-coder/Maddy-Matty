import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { Language } from "../data/translations";

export class GeminiService {
  private createClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async sendMessage(message: string, language: Language = 'it'): Promise<string> {
    try {
      const ai = this.createClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: message,
        config: {
          systemInstruction: `${SYSTEM_PROMPT}\nRispondi in: ${language}.`,
          temperature: 0.8,
          tools: [{ googleSearch: {} }]
        },
      });
      return response.text || "Ops! Qualcosa è andato storto nella WBStory.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Matty ha inciampato sui cavi! Riprova tra un momento.";
    }
  }

  async generateStory(prompt: string, language: Language = 'it'): Promise<string> {
    try {
      const ai = this.createClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Crea uno script creativo per un video di Maddy e Matty basato su: ${prompt}`,
        config: {
          systemInstruction: `${SYSTEM_PROMPT}\nUsa la lingua: ${language}.`,
          thinkingConfig: { thinkingBudget: 4000 }
        }
      });
      return response.text || "La storia non è stata generata correttamente.";
    } catch (error) {
      console.error("Gemini Story Error:", error);
      return "Errore durante la creazione dello script.";
    }
  }

  async generateVideo(prompt: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    try {
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `High quality cinematic creator video of Maddy and Matty: ${prompt}`,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) throw new Error("Video non disponibile");
      
      return `${downloadLink}&key=${process.env.API_KEY}`;
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
        throw new Error("KEY_RESET_REQUIRED");
      }
      throw error;
    }
  }
}

export const gemini = new GeminiService();