import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Example endpoint: recommend gear
app.post("/recommend", async (req, res) => {
  const { height, weight, playStyle } = req.body;

  // Placeholder: call OpenAI or any AI model here
  const mockRecommendation = {
    skis: "All-mountain skis, 170cm",
    boots: "Medium flex boots, size 28",
    reasoning: `Based on height=${height}, weight=${weight}, style=${playStyle}`
  };

  res.json(mockRecommendation);
});

// Serve client build (for production)
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../client/build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
