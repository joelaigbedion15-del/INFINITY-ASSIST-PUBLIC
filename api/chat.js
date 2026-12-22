
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "API key missing" });
  }

  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "No messages provided" });
    }

    const safeMessages = messages.slice(-20).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 10000)
    }));

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        instructions: "You are INFINITY ASSIST, a helpful general-purpose AI assistant. Answer clearly and helpfully in the user's language.",
        input: safeMessages
      })
    });

    const data = await response.json();

    if (!response.ok) {
  console.error("OpenAI API Error:", {
    status: response.status,
    requestId: response.headers.get("x-request-id"),
    error: data.error || data
  });

  return res.status(502).json({
    error: "AI request failed"
  });
    }

  
  
  
    
  
    

     const reply = data.output?.flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n") || data.output_text || "Keine Antwort erhalten.";

return res.status(200).json({ reply });

} catch (error) {
  console.error("INFINITY ASSIST Server Error:", error);

  return res.status(500).json({
    error: "Server error"
  });
  }
    
  
}
