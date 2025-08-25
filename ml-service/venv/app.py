from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline

app = FastAPI()

# ---------- Sentiment Model (Social Media Aware) ----------
SENTIMENT_MODEL = "cardiffnlp/twitter-xlm-roberta-base-sentiment"
sentiment_model = pipeline("sentiment-analysis", model=SENTIMENT_MODEL)

# ---------- Emotion Model (DistilRoBERTa - Lightweight) ----------
EMOTION_MODEL = "j-hartmann/emotion-english-distilroberta-base"
emotion_model = pipeline("text-classification", model=EMOTION_MODEL, top_k=None)

# Positive emojis list for correction
positive_emojis = ["😍", "🔥", "✨", "❤️", "😃", "😊", "🥳", "👍"]

class TextIn(BaseModel):
    text: str

@app.post("/classify")
def classify(text_in: TextIn):
    text = text_in.text

    # ---- Sentiment Prediction ----
    sentiment_res = sentiment_model(text)[0]
    sentiment_pred = sentiment_res["label"].lower()
    sentiment_score = float(sentiment_res["score"])

    # ---- Emoji-Aware Correction ----
    if any(e in text for e in positive_emojis):
        if sentiment_pred == "negative" and sentiment_score > 0.7:
            sentiment_pred = "positive"  # override if strong positive emojis are present

    # ---- Emotion Prediction ----
    emotion_results_raw = emotion_model(text)[0]
    emotion_results = {item["label"]: float(item["score"]) for item in emotion_results_raw}
    top_emotion = max(emotion_results, key=emotion_results.get)

    return {
        "text": text,
        "sentiment": {
            "predicted": sentiment_pred,
            "confidence": sentiment_score
        },
        "emotions": {
            "distribution": emotion_results,
            "predicted": top_emotion
        }
    }