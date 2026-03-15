import { GoogleGenAI } from '@google/genai';

// We initialize the client inside a function to allow the API key to be set 
// from the environment variables which Vite provides at runtime.
let aiClient = null;

export function getGeminiClient() {
  if (!aiClient) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("VITE_GEMINI_API_KEY is not defined in environment variables.");
    }
    // Initialize the new Google GenAI SDK
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

export async function generateAgentResponse(systemPrompt, userPrompt) {
  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    // Fallback Mock Mode if API key is not set
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      console.warn("Using mocked AI response. Please set VITE_GEMINI_API_KEY in .env");
      // Simulate generating response (takes 1-2s)
      await new Promise(resolve => setTimeout(resolve, 1500));
      return `### Mocked Response
This is a mocked response for testing the UI. 
The system instruction was: *${systemPrompt.substring(0, 50)}...*

To see real AI responses, add your Gemini API Key in the \`.env\` file.`;
    }

    const ai = getGeminiClient();
    
    // Using gemini-2.5-flash for speed and lower cost in pipeline
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `[SYSTEM ROLE AND INSTRUCTIONS]
${systemPrompt}

[USER INPUT / PREVIOUS OUTPUT]
${userPrompt}`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
