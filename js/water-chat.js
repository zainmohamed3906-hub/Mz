// Water Management AI Chat Functionality

// DOM references
const chatContainer = document.getElementById("chatContainer");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const inputContainer = document.getElementById("inputContainer");

let conversationHistory = [];

// Adds message bubble to chat log
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = "message " + sender;
  div.textContent = text;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// AI Greeting
document.addEventListener("DOMContentLoaded", () => {
  addMessage("مرحبًا! أنا مساعد Smart Water Management من Envaro. اسألني أي شيء عن الري وإدارة المياه.", "bot");
});

// AI Chat logic: sends input to Google Gemini API
async function sendToAI(userText) {
  addMessage(userText, "user");
  conversationHistory.push({ role: "user", content: userText });
  addMessage("⏳ جاري تحليل إجابتك...", "bot");

  const prompt = conversationHistory.map(c => `${c.role}: ${c.content}`).join("\n");

  try {
    const response = await fetch(
      CONFIG.GEMINI_API_ENDPOINT + "?key=" + CONFIG.GEMINI_API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API error:", response.status, errText);
      addMessage(`❌ API ${response.status}: ${errText}`, "bot");
      return;
    }

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "حدث خطأ أثناء جلب التوصية.";
    addMessage(aiText, "bot");
    conversationHistory.push({ role: "bot", content: aiText });
  } catch (err) {
    console.error("Network/JS error calling Gemini:", err);
    addMessage("❌ فشل الاتصال بالذكاء الصناعي.", "bot");
  }
}

// Input handler (submit via button OR Enter)
inputContainer.addEventListener("submit", event => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;
  userInput.value = "";
  sendToAI(text);
});

// Allow "Enter" to send message
userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});
