import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import analyzeRoutes from "./routes/analyze.js";

const app = express();
app.use(cors());
app.use(express.json());

// Atlas URI (replace <password>)
const mongoURI = "mongodb+srv://ayush:Pranjal%403105@cluster0.pd62fd0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Atlas connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// Routes
app.use("/api/analyze", analyzeRoutes);

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
