export interface ChatApiResponse {
  answer?: string;
  suggestions?: string[];
}

export async function askBot(question: string): Promise<ChatApiResponse> {
  try {
    const res = await fetch("http://localhost:5000/api/v1/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    if (!res.ok) {
      throw new Error(`Server responded with status ${res.status}`);
    }

    const data: ChatApiResponse = await res.json();
    return data;
  } catch (err) {
    console.error("Chat API error:", err);
    return {};
  }
}
