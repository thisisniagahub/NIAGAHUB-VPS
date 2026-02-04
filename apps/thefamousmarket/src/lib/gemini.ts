import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface ContentAnalysis {
    hook: string;
    viralReasons: string[];
    emotionalTriggers: string[];
    marketingAngle: string;
    improvementTips: string[];
}

export async function analyzeContent(content: string, platform: 'tiktok' | 'instagram' | 'youtube'): Promise<ContentAnalysis | null> {
    if (!genAI) {
        console.warn("Missing GEMINI_API_KEY");
        return null;
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `
    Act as a world-class viral marketing expert (like Khairul Aming's strategist).
    Analyze the following raw content scraped from ${platform}:
    
    ---
    ${content.substring(0, 10000)} // Limit context to avoid token limits
    ---

    Extract the following insights in strictly valid JSON format:
    {
      "hook": "The specific hook used in the first 3 seconds or text",
      "viralReasons": ["reason 1", "reason 2", "reason 3"],
      "emotionalTriggers": ["curiosity", "hunger", "FOMO", "etc"],
      "marketingAngle": "The core angle (e.g., educational, shock value, ASMR)",
      "improvementTips": ["tip 1", "tip 2"]
    }
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean JSON string (remove markdown code blocks if present)
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(jsonString) as ContentAnalysis;
    } catch (error) {
        console.error("Gemini analysis failed:", error);
        return null;
    }
}
