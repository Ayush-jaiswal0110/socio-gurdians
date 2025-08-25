import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  text: String,
  sentiment: String,
  score: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Post", postSchema);
