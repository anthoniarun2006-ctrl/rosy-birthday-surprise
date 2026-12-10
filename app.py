from flask import Flask, jsonify, send_from_directory
from pathlib import Path
import random

app = Flask(__name__)

BASE = Path(__file__).resolve().parent

ROASTS = [
    "Breaking news! The birthday queen is still dramatic! 😂",
    "You are not getting older. You are becoming vintage! 👑",
    "Official report: 100% attitude and 200% drama!",
    "Your superpower is annoying everyone professionally! 🤣",
    "You are the family Wi-Fi: everyone needs you!",
    "May your cake be huge and your problems tiny! 🎂"
]

@app.route("/")
def home():
    return send_from_directory(BASE, "index.html")

@app.route("/api/roast")
def roast():
    return jsonify({
        "message": random.choice(ROASTS)
    })

@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "Birthday magic is online!"
    })

if __name__ == "__main__":
    app.run(debug=True)