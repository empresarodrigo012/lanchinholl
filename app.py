from flask import Flask, render_template, request, jsonify
import json
from pathlib import Path

app = Flask(__name__)
DATA_FILE = Path(__file__).parent / "ranking.json"

@app.get("/")
def index():
    return render_template("index.html")

@app.get("/api/ranking")
def ranking():
    if DATA_FILE.exists():
        try:
            data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            data = []
    else:
        data = []
    return jsonify(sorted(data, key=lambda x: x.get("score", 0), reverse=True)[:10])

@app.post("/api/ranking")
def save_score():
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name", "Anônimo")).strip()[:18] or "Anônimo"
    character = str(payload.get("character", "Xininho"))[:24]
    try:
        score = max(0, min(999999, int(payload.get("score", 0))))
    except (TypeError, ValueError):
        return jsonify({"error": "Pontuação inválida"}), 400

    if DATA_FILE.exists():
        try:
            data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            data = []
    else:
        data = []
    data.append({"name": name, "character": character, "score": score})
    data = sorted(data, key=lambda x: x["score"], reverse=True)[:50]
    DATA_FILE.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return jsonify({"ok": True, "ranking": data[:10]})

if __name__ == "__main__":
    app.run(debug=True)
