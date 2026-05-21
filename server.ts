import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Schema } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.OBJECT,
      properties: {
        total_comments: { type: Type.INTEGER },
        dominant_sentiment: { type: Type.STRING },
        alert_level: { type: Type.STRING },
      },
      required: ["total_comments", "dominant_sentiment", "alert_level"]
    },
    sentiment_distribution: {
      type: Type.OBJECT,
      properties: {
        positive: { type: Type.INTEGER },
        neutral: { type: Type.INTEGER },
        negative: { type: Type.INTEGER },
      },
      required: ["positive", "neutral", "negative"]
    },
    product_analysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          product_name: { type: Type.STRING },
          mentions_count: { type: Type.INTEGER },
          sentiment_score: { type: Type.NUMBER },
          top_issues: { type: Type.ARRAY, items: { type: Type.STRING } },
          top_praises: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommended_action: { type: Type.STRING },
        },
        required: ["product_name", "mentions_count", "sentiment_score", "top_issues", "top_praises", "recommended_action"]
      }
    },
    urgent_alerts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          context: { type: Type.STRING },
          suggested_response: { type: Type.STRING },
        },
        required: ["context", "suggested_response"]
      }
    }
  },
  required: ["summary", "sentiment_distribution", "product_analysis", "urgent_alerts"]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase limit for large files
  app.use(express.json({ limit: "50mb" }));
  app.use(express.text({ limit: "50mb" }));

  app.post("/api/analyze", async (req, res) => {
    try {
      let mode = 'file';
      let payload = '';

      if (typeof req.body === 'object' && req.body.mode) {
        mode = req.body.mode;
        payload = req.body.payload;
      } else if (typeof req.body === 'string') {
        mode = 'file';
        payload = req.body;
      } else {
        res.status(400).json({ error: "Format request tidak valid" });
        return;
      }
      
      if (!payload || typeof payload !== "string") {
        res.status(400).json({ error: "Data payload kosong" });
        return;
      }
      
      if (!process.env.GEMINI_API_KEY) {
         res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
         return;
      }

      let prompt = "";
      if (mode === 'url') {
        const urlStr = payload;
        let metadataInfo = "";
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3500);
          const pageRes = await fetch(urlStr, { 
             signal: controller.signal,
             headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
          });
          clearTimeout(timeoutId);
          if (pageRes.ok) {
             const html = await pageRes.text();
             const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
             const title = titleMatch ? titleMatch[1].trim() : 'Tidak diketahui';
             metadataInfo = `Judul Halaman: ${title}`;
          }
        } catch (e) {
           metadataInfo = "Tidak dapat mengambil metadata halaman.";
        }

        prompt = `You are an AI assistant analyzing live commerce chat logs. The user provided a live stream URL: ${urlStr}\n\nWeb Metadata scrape:\n${metadataInfo}\n\nTask: Analyze the URL and Metadata to determine the exact product being sold. Generate a highly realistic simulated chat analytics report for THAT specific product category.\n\nCRITICAL RULES:\n1. If the URL, Title, or Username implies HANDPHONES, ELECTRONICS, or GADGETS (or if it is completely ambiguous), you MUST simulate an Electronics/Handphone stream. Include terms like Specs, RAM, Storage, Battery, Camera, Garansi, and IMEI.\n2. STRICTLY PROHIBITED: DO NOT use fashion/clothing terms (like "ukuran M", "bahan tipis", "jahitan") AT ALL unless the URL/title explicitly proves it's a clothing store.\n3. Set 'total_comments' to a realistic number between 500 and 1500.\n4. RETURN ALL TEXT RESPONSES, SUMMARIES, AND CONTEXTS IN INDONESIAN LANGUAGE.`;
      } else {
        const text = payload;
        const allLines = text.split('\n').filter((line: string) => line.trim().length > 0);
        const totalOriginalLines = allLines.length;
        
        // OPTIMIZATION: Take only last 100 lines to significantly speed up LLM processing
        let truncatedLines = allLines;
        if (allLines.length > 100) {
          truncatedLines = allLines.slice(-100);
        }
        
        const linesCount = truncatedLines.length;
        const truncatedText = truncatedLines.join('\n');

        prompt = `You are an AI assistant analyzing live commerce chat logs. To speed up analysis, you are given a sample of ${linesCount} lines (out of ${totalOriginalLines} total comments in the session). Here is the data segment:\n\n${truncatedText}\n\nTask: Extract sentiment trends, product complaints, recommendations, and urgent alerts based on this data. IMPORTANT: You MUST use the true total of ${totalOriginalLines} for 'total_comments' in your summary. If the provided text is junk, irrelevant, or not a chat log, return empty arrays for 'product_analysis' and 'urgent_alerts', set alert_level to 'Rendah', dominant_sentiment to 'Netral', and 0 for sentiment distributions. Do not hallucinate data. RETURN ALL TEXT RESPONSES, SUMMARIES, AND CONTEXTS IN INDONESIAN LANGUAGE.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
      });

      if (response.text) {
        const jsonResponse = JSON.parse(response.text);
        res.json(jsonResponse);
      } else {
        res.status(500).json({ error: "No response text generated by Gemini." });
      }
    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: err.message || "Failed to process data via Gemini API" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
