const form = document.getElementById("chat-form");
const messages = document.getElementById("messages");
const input = document.getElementById("user-input");



function appendMessage(text, className = "user") {
  const el = document.createElement("div"); // نعمل div جديد
  el.className = "message " + className;    // نديها الكلاس المناسب
  el.innerText = text;                      // نحط فيها النص
  messages.appendChild(el);                 // نضيفها داخل صندوق الرسائل
  messages.scrollTop = messages.scrollHeight; // نخليها دايمًا تنزل تحت
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const userText = input.value.trim();
  if (userText === "") return;

  appendMessage(userText, "user"); // نعرض الرسالة فعلاً
  input.value = ""; // نفرّغ المربع بعد الإرسال


  appendMessage("...بيفكر 🤔", "bot"); // رسالة مؤقتة
  const aiReply = await getAIResponse(userText);

  appendMessage(aiReply, "bot"); // نعرض الرد الحقيقي

});
// 


async function getAIResponse(userText) {
  try {
    const response = await fetch("https://chat-bot-oxznv9nhp-abdos-projects-e8fd4da4.vercel.app/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userText }),
    });

    const data = await response.json();
    const aiReply = data.choices?.[0]?.message?.content || "مش قادر أرد دلوقتي 😅";
    return aiReply;

  } catch (error) {
    console.error("Error:", error);
    return "فيه مشكلة يا نجم 😢";
  }
}







