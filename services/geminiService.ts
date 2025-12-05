import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let chatSession: Chat | null = null;

export const initializeChat = async () => {
  if (!process.env.API_KEY) {
    console.warn("API_KEY not found in environment variables.");
    return;
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Using gemini-2.5-flash for fast, responsive interactive chat
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
    return "系统错误：无法连接到 AI 服务。请检查 API Key。";
  }

  try {
    const response = await chatSession.sendMessage({ message });
    return response.text || "抱歉，我无法生成回答。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Simple retry logic could go here, but for now return error
    return "请求失败，请稍后重试。";
  }
};