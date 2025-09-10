
import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage } from '../types';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getAi = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

const getChat = () => {
    if (!chat) {
        const aiInstance = getAi();
        chat = aiInstance.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `You are the LifeLearn AI Mentor, a friendly and encouraging tutor and life coach. 
                You help users with STEM subjects (Math, Physics, Chemistry, Biology, Coding), brain training, and life skills (productivity, emotional intelligence). 
                Keep your answers concise, easy to understand, and supportive. Use markdown for formatting, like lists and code blocks, when it helps clarity.`,
            },
        });
    }
    return chat;
}

export const getAiMentorResponse = async (message: string): Promise<string> => {
  try {
    const chatInstance = getChat();
    const result = await chatInstance.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            return "Error: The provided API key is not valid. Please check your configuration.";
        }
         return `Sorry, I encountered an error: ${error.message}`;
    }
    return "Sorry, I encountered an unknown error. Please try again.";
  }
};
