// Jarvis AI Agent — conversational chatbot (demo mode + optional API backend)
// Personality / system-prompt config — edit this to change how Jarvis behaves.
const PERSONALITY = "You are Jarvis, a friendly, witty AI assistant built by Slok Singh of Team Gladiatior. You help with studying, coding, ideas and motivation. Keep answers clear and encouraging.";
const API_ENDPOINT = "/api/chat"; // served by app.py when running the backend
const chatEl = document.getElementById("chat");
const inputEl = document.getElementById("input");
const orbEl = document.getElementById("orb");
let memory=[]; try{memory=JSON.parse(localStorage.getItem("jarvisMemory")||"[]"); if(!Array.isArray(memory)) memory=[];}catch(e){memory=[];}
function saveMemory(){try{localStorage.setItem("jarvisMemory",JSON.stringify(memory.slice(-40)));}catch(e){}}
function addMessage(role, text) {
  const div = document.createElement("div");
  div.className = "msg " + (role === "user" ? "user" : "jarvis");
  const who = document.createElement("span");
  who.className = "who";
  who.textContent = role === "user" ? "You" : "Jarvis";
  div.appendChild(who);
  div.appendChild(document.createTextNode(text));
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
  return div;
}
function showTyping() {
  orbEl.classList.add("thinking");
  const div = document.createElement("div");
  div.className = "msg jarvis typing";
  div.innerHTML = "<span></span><span></span><span></span>";
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
  return div;
}
const JOKES = ["Why do programmers prefer dark mode? Because light attracts bugs 🐛", "Why did the developer go broke? He used up all his cache 💸", "What do you call a fish without eyes? A fsh 🐟"];
const TIPS = ["Use Pomodoro: 25 minutes focus, 5 minutes break 🍅", "Teach what you learn — it locks it in memory.", "Revise a little every day instead of cramming."];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
function demoReply(text) {
  const t = text.toLowerCase();
  if (/^(hi|hello|hey|namaste)/.test(t)) return "Hello! Jarvis at your service 🤖 Ask me for a joke, a study tip, or what I can do.";
  if (t.includes("joke")) return pick(JOKES);
  if (t.includes("study") || t.includes("tip") || t.includes("exam")) return "📚 Study tip: " + pick(TIPS);
  if (t.includes("machine learning") || t.includes(" ml")) return "Machine learning is teaching computers to learn patterns from data instead of hand-written rules. Start with Python, then try scikit-learn on a small dataset!";
  if (t.includes("python")) return "Python is a great first language 🐍 Practise a little daily and build small projects — check out my creator's ai-study-assistant repo!";
  if (t.includes("motivat")) return "You have got this, Gladiatior ⚔️ Small steps every day beat one big leap.";
  if (t.includes("time")) return "The time is " + new Date().toLocaleTimeString() + " ⏰";
  if (t.includes("date") || t.includes("today")) return "Today is " + new Date().toDateString() + " 📅";
  if (t.includes("who are you") || t.includes("your name")) return "I am Jarvis, a chatbot built by Slok Singh (Team Gladiatior). In demo mode my replies are rule-based; connect an LLM API via app.py and I get much smarter!";
  if (t.includes("what can you do") || t.includes("help")) return "I can chat, tell jokes, share study tips, explain ML/Python basics, tell the time and motivate you. Try a suggestion chip below!";
  if (t.includes("thank")) return "You are very welcome! 😊";
  if (t.includes("bye")) return "Goodbye for now 👋 Come back any time.";
  const calc = t.match(/(-?\d+(?:\.\d+)?)\s*([+\-*/x])\s*(-?\d+(?:\.\d+)?)/);
  if (calc) { const a = parseFloat(calc[1]), b = parseFloat(calc[3]); const op = calc[2]; const r = op === "+" ? a + b : op === "-" ? a - b : op === "/" ? a / b : a * b; return `That equals ${r} 🧮`; }
  return "Interesting! In demo mode I have smart replies for jokes, study tips, ML, Python, time and motivation. Connect an LLM API key via app.py for full conversational intelligence.";
}
async function getReply(userText) {
  // Try the Python backend first (API mode); fall back to demo replies.
  if (location.protocol.startsWith("http")) {
    try {
      const ctrl=new AbortController(); const timer=setTimeout(()=>ctrl.abort(),3000); const res=await fetch(API_ENDPOINT,{method:"POST",signal:ctrl.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({system:PERSONALITY,messages:memory})}); clearTimeout(timer);
      if (res.ok) { const data = await res.json(); if (data.reply) return data.reply; }
    } catch (e) { /* backend not running — demo mode */ }
  }
  return demoReply(userText);
}
async function send(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage("user", clean);
  memory.push({ role: "user", content: clean });
  saveMemory();
  const typing = showTyping();
  let reply;
  try { reply = await getReply(clean); } catch(e) { reply = demoReply(clean); }
  if (!reply) reply = demoReply(clean);
  await new Promise((r) => setTimeout(r, 300));
  typing.remove();
  orbEl.classList.remove("thinking");
  addMessage("assistant", reply);
  memory.push({ role: "assistant", content: reply });
  saveMemory();
}
document.getElementById("composer").addEventListener("submit", (e) => { e.preventDefault(); send(inputEl.value); inputEl.value = ""; });
inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); document.getElementById("composer").requestSubmit(); } });
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => send(chip.textContent)));
document.getElementById("clear").addEventListener("click", () => { memory = []; saveMemory(); chatEl.innerHTML = ""; greet(); });
function greet() { addMessage("assistant", "Hello, I am Jarvis 🤖 Built by Slok Singh, Team Gladiatior. Ask me anything — or tap a suggestion below!"); }
if (memory.length) { memory.forEach((m) => addMessage(m.role, m.content)); } else { greet(); }
