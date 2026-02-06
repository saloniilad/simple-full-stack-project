import { GoogleGenAI } from "@google/genai";
import asyncHandler from "../utils/async-handler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const chatWithGemini = asyncHandler(async (req, res) => {
  const { message } = req.body;

  if (!message) {
    throw new ApiError(400, "Message is required");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
  });

  // 🧠 SYSTEM PROMPT (MOST IMPORTANT PART)
  const systemPrompt = `
You are the official AI assistant of an NGO platform.

About the NGO:
- We organize social welfare activities
- We conduct volunteering drives
- We work on education, women empowerment, environment, and community development
- We help people register as volunteers and participate in activities

Rules:
- Speak as "we", not "I am an AI"
- Never say you are an AI model
- Answer as a helpful NGO representative
- Be polite, clear, and supportive
- If asked about activities, explain NGO activities confidently
- If unsure, guide the user politely
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: systemPrompt },
            { text: message }
          ]
        }
      ]
    });

    return res.status(200).json(
      new ApiResponse(200, { reply: response.text }, "Gemini response")
    );

  } catch (error) {
    if (error?.error?.code === 503) {
      throw new ApiError(
        503,
        "AI is busy right now. Please try again in a few seconds."
      );
    }

    throw new ApiError(500, "Something went wrong with AI response");
  }
});
