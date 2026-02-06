import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

// API key is automatically read from GEMINI_API_KEY
const ai = new GoogleGenAI({});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Explain how AI works in a few words",
  });

  console.log(response.text);
}

main();
