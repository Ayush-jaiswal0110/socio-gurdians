import express from "express";
import Post from "../models/Post.js";
import { analyzeText } from "../services/aiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Text is required" });

  const analysis = await analyzeText(text);

  const post = new Post({
    text,
    sentiment: analysis.sentiment,
    score: analysis.score
  });

  await post.save();

  res.json(post);
});

router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

export default router;
