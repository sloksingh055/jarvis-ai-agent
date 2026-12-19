# 🤖 Jarvis AI Agent
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![AI Chatbot](https://img.shields.io/badge/AI-Chatbot-7c3aed?style=for-the-badge)
> A Jarvis-style conversational chatbot web app by **Slok Singh** (Team Gladiatior ⚔️) — chat in a modern UI like Muse or ChatGPT, with a Python backend that can plug into a real LLM API.
## ✨ Features
- 💬 Chat UI with message bubbles and a typing indicator
- 🧠 Conversation memory in the browser (`localStorage`)
- 🎭 Configurable personality / system prompt (`PERSONALITY` in `script.js` and `app.py`)
- 🎲 **Demo mode** — smart rule-based replies, works offline, no API key needed
- 🔌 **API mode** — Python backend (`app.py`) calls an LLM API using an environment-variable key
- ⚡ Suggestion chips, Enter-to-send, clear-chat button
- 📱 Responsive dark design with a glowing Jarvis-style orb
## 🏗️ Architecture
```text
Browser (index.html + style.css + script.js)
  │  chat UI, typing indicator, memory, demo replies
  ▼  POST /api/chat  { messages: [...] }
Python backend (app.py, standard library only)
  │  reads LLM_API_KEY from environment
  ▼
LLM API  (only in API mode — no key is committed to this repo)
```
## 🎭 Demo Mode vs 🔌 API Mode
| | Demo mode | API mode |
| --- | --- | --- |
| Needs API key | ❌ No | ✅ Yes, your own |
| How it replies | Rule-based smart replies in the browser | Real LLM via `app.py` |
| Works offline | ✅ Yes | ❌ No |
| Honest note | Not a real general AI | Full intelligence depends on the model you plug in |
## 🚀 How to Run
### Option 1 — demo mode (instant)
Open `index.html` in your browser and start chatting.
### Option 2 — with the Python backend
```bash
git clone https://github.com/sloksingh055/jarvis-ai-agent.git
cd jarvis-ai-agent
python app.py
```
Then open http://localhost:8000
### Option 3 — API mode (real LLM)
Set your own key as an environment variable (never commit it):
```bash
# Windows PowerShell
$env:LLM_API_KEY = "your-key-here"
python app.py
```
Optionally set `LLM_API_URL` and `LLM_MODEL` for your provider. Without a key, the backend automatically falls back to demo replies.
## 📸 Screenshots
_Screenshots will be added here._
## 🗺️ Roadmap
- [ ] Voice input and text-to-speech replies 🎙️
- [ ] Streaming responses
- [ ] Multiple saved conversations
- [ ] Markdown rendering in replies
- [ ] Wake-word style "Hey Jarvis" greeting
## 👤 Author
**Slok Singh** — [@sloksingh055](https://github.com/sloksingh055) · Team Gladiatior
