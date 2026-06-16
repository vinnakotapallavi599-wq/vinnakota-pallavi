import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization of Gemini client to prevent crash if key is missing
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please configure it in your AI Studio Secrets panel.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// -------------------------------------------------------------
// API Routes
// -------------------------------------------------------------

// Health check and secret state endpoint
app.get("/api/health", (req, res) => {
  const hasKey = !!process.env.GEMINI_API_KEY;
  res.json({
    status: "ok",
    apiKeyConfigured: hasKey,
    timestamp: new Date().toISOString(),
  });
});

// Mentor Chat Endpoint
app.post("/api/mentor/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required." });
      return;
    }

    const ai = getGeminiClient();

    // Construct structured prompt with role identity to serve as a supportive Academic Mentor
    const systemPrompt = `You are "Dr. Athena", an supportive, expert Academic Mentor and Study Planner specializing in Artificial Intelligence, Machine Learning, Python, Web Development, and GATE preparation. 
Your goal is to guide diploma/polytechnic students to bridge the gap between their practical syllabus and advanced software engineering/competitive exams.
Your tone should be highly inspiring, structured, clear, and pragmatic.
Structure your answers with scannable bullet points, actionable daily activities, and clear academic advice. 
Never larp or spit out "AI slop" or mock terminal logging. Be a humble and encouraging human expert.
If the student asks for scheduling adjustments during college exams, help them reduce study time to 2-3 high-yield hours focusing on quick-revision and formulas, restoring full 6 hours post-exams.`;

    // Format chat history for Gemini API
    // Gemini chat API expects structural array of contents
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }],
        });
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in mentor chat:", error);
    res.status(500).json({ 
      error: error.message || "An error occurred while communicating with the academic mentor.",
    });
  }
});

// Dynamic Concept Quiz Generation Endpoint
app.post("/api/mentor/quiz", async (req, res) => {
  try {
    const { subject, level } = req.body;
    const selectedSubject = subject || "General Tech & AI/ML Basics";
    const selectedLevel = level || "Beginner";

    const ai = getGeminiClient();

    const quizPrompt = `Generate a 5-question conceptual practice quiz on the subject of: "${selectedSubject}" at the difficulty level: "${selectedLevel}".
The target audience is diploma/polytechnic students preparing for software roles, GATE exams, and AI/ML project building.
Ensure the questions cover important theoretical or practical foundations (e.g. key Python behaviors, Mathematics foundations like Linear Algebra or Probability, Data Structures details, core AI/ML concept computations, or mock GATE-level questions).
Provide exactly 4 distinct multiple-choice options for each question.
Make sure the "correctIndex" is a zero-indexed integer (0-3) pointing to the correct option listed.
Provide a clear, brief pedagogical "explanation" for why the answer is correct to help them learn from their mistakes.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: quizPrompt,
      config: {
        systemInstruction: "You are an automated academic evaluator generating structured training quizzes.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          description: "List of quiz questions",
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The clear multiple-choice question." },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Four choices for the answer.",
              },
              correctIndex: { type: Type.INTEGER, description: "The zero-based index of the correct option (0-3)." },
              explanation: { type: Type.STRING, description: "Helpful educational explanation explaining why the option is correct." },
            },
            required: ["question", "options", "correctIndex", "explanation"],
          },
        },
      },
    });

    const quizRaw = response.text;
    if (!quizRaw) {
      throw new Error("Received empty response from quiz generator model.");
    }

    const quizJSON = JSON.parse(quizRaw.trim());
    res.json({ questions: quizJSON });
  } catch (error: any) {
    console.error("Error generating quiz:", error);
    res.status(500).json({
      error: error.message || "An error occurred while generating your practice quiz.",
    });
  }
});

// -------------------------------------------------------------
// Vite Middleware / Static Asset Serving
// -------------------------------------------------------------
async function setupViteServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

setupViteServer().catch((err) => {
  console.error("Failed to bootstrap application server:", err);
});
