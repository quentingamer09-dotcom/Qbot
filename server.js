import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Memory array to simulate multi-turn chat
let chatMemory = [];

// QBot moods and personality
const moods = ["happy", "curious", "sarcastic", "shy"];
const personalityResponses = {
  happy: ["I'm Glad Quentin made me fr"],
  curious: ["bruh"],
  sarcastic: ["this is hell im stuck to the same 4 prompts"],
  shy: ["I Lied im not glad he made me"]
};

// Helper to pick random item
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  // Add to memory
  chatMemory.push({ role: "user", content: message });
  if (chatMemory.length > 10) chatMemory.shift(); // limit memory to last 10

  // Pick random mood and response
  const mood = randomItem(moods);
  const reply = randomItem(personalityResponses[mood]);

  // Add bot response to memory
  chatMemory.push({ role: "bot", content: reply });

  res.json({ reply, mood });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ QBot server running on http://localhost:${PORT}`));