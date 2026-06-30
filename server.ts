import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import "dotenv/config";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Logic
  const getGeminiClient = () => {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing. Please configure it in the AI Studio Secrets panel.");
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  };

  app.post("/api/hint", async (req, res) => {
    try {
      const { question, options, selectedOption } = req.body;
      const ai = getGeminiClient();
      
      const prompt = `You are a helpful and encouraging tutor. 
The student is stuck on the following multiple-choice question:
"${question}"

Options:
${options.map((opt: string, i: number) => `${i + 1}. ${opt}`).join('\n')}

${selectedOption ? `The student is currently considering or previously selected: "${selectedOption}".` : 'The student has not selected an answer yet.'}

Provide a short, progressive hint (max 3 sentences) that guides the student toward the correct logic WITHOUT revealing the exact answer. Highlight the key part of the premise they should focus on.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });

      res.json({ hint: response.text });
    } catch (error: any) {
      console.error("Error generating hint:", error);
      if (error?.status === 429 || error?.message?.includes('429') || error?.status === 'RESOURCE_EXHAUSTED' || error?.message?.includes('RESOURCE_EXHAUSTED')) {
         return res.status(429).json({ error: "API quota exceeded for Gemini 3.1 Pro Preview. Please try again later or check your API key billing details." });
      }
      res.status(500).json({ error: error.message || "Failed to generate hint" });
    }
  });

  app.post("/api/analyze", async (req, res) => {
    try {
      const { results } = req.body;
      const ai = getGeminiClient();

      const prompt = `You are an expert tutor providing post-test analysis. 
The student has completed a mock test. Here are the results:
${JSON.stringify(results, null, 2)}

Provide a concise, encouraging, and highly specific analysis:
1. Explain WHY the correct answers are right and WHY the chosen distractors were incorrect for the questions the student got wrong.
2. Identify a specific weakness or pattern in their mistakes (if any).
3. Provide a short 3-bullet-point study guide to help them improve.

Return the response in markdown format.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });

      res.json({ analysis: response.text });
    } catch (error: any) {
      console.error("Error analyzing results:", error);
      if (error?.status === 429 || error?.message?.includes('429') || error?.status === 'RESOURCE_EXHAUSTED' || error?.message?.includes('RESOURCE_EXHAUSTED')) {
         return res.status(429).json({ error: "API quota exceeded for Gemini 3.1 Pro Preview. Please try again later or check your API key billing details." });
      }
      res.status(500).json({ error: error.message || "Failed to analyze results" });
    }
  });

  app.post("/api/study-plan", async (req, res) => {
    try {
      const { incorrectAnswers } = req.body;
      const ai = getGeminiClient();

      const prompt = `You are an expert tutor. The student has completed a mock test and got the following questions incorrect:
${JSON.stringify(incorrectAnswers, null, 2)}

Provide a personalized, highly actionable study guide for their weak areas.
1. Identify the core concepts they are struggling with based on the topics.
2. Provide a step-by-step study plan to master these concepts.
3. Suggest specific exercises or methods to practice.

Return the response in markdown format.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });

      res.json({ studyPlan: response.text });
    } catch (error: any) {
      console.error("Error generating study plan:", error);
      if (error?.status === 429 || error?.message?.includes('429') || error?.status === 'RESOURCE_EXHAUSTED' || error?.message?.includes('RESOURCE_EXHAUSTED')) {
         return res.status(429).json({ error: "API quota exceeded for Gemini 3.1 Pro Preview. Please try again later or check your API key billing details." });
      }
      res.status(500).json({ error: error.message || "Failed to generate study plan" });
    }
  });


  app.post("/api/generate-question", async (req, res) => {
    try {
      const { topic, section, exam } = req.body;
      const ai = getGeminiClient();

      const prompt = `You are an expert test creator for the ${exam} exam.
Generate a multiple-choice question for the section "${section}" on the topic "${topic}".
The question should be challenging and follow the standard ${exam} format.
Return the output strictly as a JSON object with this structure:
{
  "exam": "${exam}",
  "section": "${section}",
  "topic": "${topic}",
  "text": "The question text here...",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctOptionIndex": 0 // index of the correct option (0-3)
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          responseMimeType: "application/json"
        }
      });

      const questionData = JSON.parse(response.text);
      res.json({ question: questionData });
    } catch (error: any) {
      console.error("Error generating question:", error);
      if (error?.status === 429 || error?.message?.includes('429') || error?.status === 'RESOURCE_EXHAUSTED' || error?.message?.includes('RESOURCE_EXHAUSTED')) {
         return res.status(429).json({ error: "API quota exceeded for Gemini 3.1 Pro Preview. Please try again later or check your API key billing details." });
      }
      res.status(500).json({ error: error.message || "Failed to generate question" });
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
