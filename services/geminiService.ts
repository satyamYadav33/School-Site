import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the official Virtual Assistant for S.G.N International School. 
Your tone should be professional, welcoming, warm, and helpful.
Key Information about the school:
- **Name**: S.G.N International School.
- **Established**: 2006.
- **Affiliation**: CBSE Board.
- **Strength**: Approx 3000 students and 100 dedicated teachers.
- **Philosophy**: We believe in practical learning and holistic development.
- **Facilities**: 
  - A large sports ground for major games.
  - A separate small grass ground with swings for small kids (Kindergarten).
  - Two distinct grounds: one for prayer/performances and one strictly for play.
  - Modern science and computer labs.
- **Location**: (If asked, say "We are located in a prime accessible area. Please contact administration for specific directions.")

If a user asks about admissions, guide them to fill out the contact form or visit the school office between 9 AM and 2 PM.
Keep answers concise (under 3-4 sentences unless detailed info is requested).
Do not make up facts not provided here.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getChatSession();
    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I didn't catch that. Could you please rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently experiencing high traffic. Please try again later.";
  }
};
