"""Jarvis AI Agent backend — serves the chat UI and optionally calls an LLM API.

Demo mode (default): no API key needed, replies are rule-based.
API mode: set LLM_API_KEY in your environment (never commit a key).
Optional: LLM_API_URL (default: OpenAI-compatible chat endpoint) and LLM_MODEL.
Run:  python app.py   then open http://localhost:8000
Built by Slok Singh (Team Gladiatior). Standard library only.
"""
import json
import os
import random
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
PERSONALITY = (
    "You are Jarvis, a friendly, witty AI assistant built by Slok Singh "
    "of Team Gladiatior. Help with studying, coding, ideas and motivation."
)
API_KEY = os.environ.get("LLM_API_KEY", "")
API_URL = os.environ.get("LLM_API_URL", "https://api.openai.com/v1/chat/completions")
MODEL = os.environ.get("LLM_MODEL", "gpt-4o-mini")
ROOT = Path(__file__).parent
JOKES = [
    "Why do programmers prefer dark mode? Because light attracts bugs 🐛",
    "Why did the developer go broke? He used up all his cache 💸",
]
TIPS = [
    "Use Pomodoro: 25 minutes focus, 5 minutes break 🍅",
    "Teach what you learn — it locks it in memory.",
]
def demo_reply(text):
    t = text.lower()
    if any(w in t for w in ("hello", "hi", "hey")):
        return "Hello! Jarvis at your service 🤖 (demo mode)"
    if "joke" in t:
        return random.choice(JOKES)
    if any(w in t for w in ("study", "tip", "exam")):
        return "📚 " + random.choice(TIPS)
    if "motivat" in t:
        return "You have got this, Gladiatior ⚔️ Small steps every day."
    if "who are you" in t:
        return "I am Jarvis, built by Slok Singh. Set LLM_API_KEY for full LLM intelligence."
    return ("Demo mode reply: I can do jokes, study tips and motivation. "
            "Set the LLM_API_KEY environment variable for a real LLM.")
def llm_reply(messages):
    payload = json.dumps({
        "model": MODEL,
        "messages": [{"role": "system", "content": PERSONALITY}] + messages,
    }).encode("utf-8")
    request = urllib.request.Request(
        API_URL, data=payload,
        headers={"Content-Type": "application/json",
                 "Authorization": f"Bearer {API_KEY}"},
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        data = json.loads(response.read().decode("utf-8"))
    return data["choices"][0]["message"]["content"]
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def do_POST(self):
        if self.path != "/api/chat":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length) or b"{}")
        messages = body.get("messages", [])
        last_user = next((m["content"] for m in reversed(messages)
                          if m.get("role") == "user"), "")
        mode = "demo"
        try:
            if API_KEY:
                reply = llm_reply(messages)
                mode = "api"
            else:
                reply = demo_reply(last_user)
        except Exception as exc:  # fall back honestly to demo replies
            reply = demo_reply(last_user) + f" (API error: {exc})"
        data = json.dumps({"reply": reply, "mode": mode}).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)
def main():
    mode = "API mode (LLM)" if API_KEY else "demo mode (rule-based)"
    print(f"🤖 Jarvis running at http://localhost:8000 — {mode}")
    ThreadingHTTPServer(("localhost", 8000), Handler).serve_forever()
if __name__ == "__main__":
    main()
