import { GoogleGenerativeAI } from '@google/generative-ai';

// Ensure the API key is defined
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set in your .env file");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default genAI;