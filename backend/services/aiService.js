import axios from "axios";

export const analyzeText = async (text) => {
  try {
    const res = await axios.post("http://localhost:8000/classify", { text });
    return res.data;
  } catch (error) {
    console.error("AI Service Error:", error.message);
    return { sentiment: "Neutral", score: 0.0 };
  }
};
