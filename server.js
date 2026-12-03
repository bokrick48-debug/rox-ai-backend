
import express from "express";
import cors from "cors";
import OpenAI from "openai";
import rateLimit from "express-rate-limit";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.use("/chat", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20
}));

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("ROX AI Backend is running!");
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const result = await ai.responses.create({
      model: "gpt-6.2-astra",
      instructions:
        "You are ROX AI, a helpful, intelligent and friendly multilingual assistant. Reply in the same language as the user.",
      input: message
    });

    res.json({
      reply: result.output_text
    });

  } catch (error) {
    console.error("ROX AI Error:", error.message);

    res.status(500).json({
      error: "AI connection failed"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ROX AI server running on port " + PORT);
});
