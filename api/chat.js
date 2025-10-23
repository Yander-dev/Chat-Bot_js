export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "طريقة الطلب مش مسموحة 😅" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const userText = req.body.message;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a friendly and intelligent AI assistant that always responds in the same language and style as the user. Be natural, helpful, and human-like. Use humor or empathy when needed.",
          },
          { role: "user", content: userText },
        ],
      }),
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "فيه مشكلة في السيرفر 😅" });
  }
}
