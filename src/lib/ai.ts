const PROXY_URL = "https://frosty-cloud-e3b9.lopikola11.workers.dev";

export async function getAIResponse(prompt: string): Promise<string> {
  try {
    const res = await fetch(PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error("AI error:", data);
      return "Sorry, I had trouble responding.";
    }
    return data.choices[0].message.content;
  } catch (error) {
    console.error("AI error:", error);
    return "Sorry, I had trouble responding.";
  }
}