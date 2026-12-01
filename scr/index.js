export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "*";
    const corsOrigin = allowed === "*" ? "*" : (origin === allowed ? origin : "null");
    const headers = {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, {headers});
    if (url.pathname === "/") return Response.json({ok:true,service:"CHATGPT 2.O API"},{headers});
    if (url.pathname !== "/api/chat" || request.method !== "POST")
      return Response.json({error:"Not found"},{status:404,headers});
    if (corsOrigin === "null") return Response.json({error:"Origin not allowed"},{status:403,headers});
    try {
      const body = await request.json();
      if (!Array.isArray(body.messages) || !body.messages.length)
        return Response.json({error:"Send at least one message."},{status:400,headers});
      const messages = body.messages.slice(-12).map(m => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0,8000)
      })).filter(m => m.content.trim());
      const result = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {messages,max_tokens:900});
      const reply = result?.response || result?.choices?.[0]?.message?.content || "";
      if (!reply) throw new Error("The AI model returned no text.");
      return Response.json({reply},{headers});
    } catch (e) {
      return Response.json({error:e?.message || "AI service unavailable."},{status:500,headers});
    }
  }
};
