export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("method not allowed");

  const userMessage = req.body?.queryResult?.queryText || "no message";

  try {
    const deepRes = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: userMessage }]
      })
    });

    const data = await deepRes.json();
    const reply = data?.choices?.[0]?.message?.content || "no reply";

    res.json({ fulfillmentText: reply });
  } catch (err) {
    console.error(err);
    res.json({ fulfillmentText: "error talking to DeepSeek" });
  }
}
