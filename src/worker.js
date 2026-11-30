const TO = "BONDPAY_SOLUTIONS@proton.me";
const reply = (status, message, ok = false) => Response.json({ok, message}, {status, headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/application") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response("Method not allowed",{status:405,headers:{Allow:"POST","Cache-Control":"no-store"}});
    if (request.headers.get("Origin") !== url.origin) return reply(403,"Request not allowed.");
    if (!(request.headers.get("Content-Type") || "").toLowerCase().startsWith("application/json")) return reply(415,"Invalid request format.");
    try {
      if (!env.RESEND_API_KEY || !env.RESEND_FROM || !env.APPLICATION_LIMIT) return reply(503,"Online submission is temporarily unavailable. Please contact us by email.");
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const {success} = await env.APPLICATION_LIMIT.limit({key:"bondpay:application:"+ip});
      if (!success) return reply(429,"Too many requests. Please try again later.");
      if (Number(request.headers.get("Content-Length")) > 4096) return reply(413,"Request too large.");
      const reader = request.body?.getReader();
      if (!reader) return reply(400,"Please enter your name and email.");
      const decoder = new TextDecoder(); let body = "", total = 0;
      while (true) {
        const {done,value} = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > 4096) { await reader.cancel(); return reply(413,"Request too large."); }
        body += decoder.decode(value,{stream:true});
      }
      body += decoder.decode();
      let data; try { data = JSON.parse(body); } catch { return reply(400,"Invalid request."); }
      if (!data || typeof data !== "object") return reply(400,"Invalid request.");
      const name = typeof data.name === "string" ? data.name.trim() : "";
      const email = typeof data.email === "string" ? data.email.trim() : "";
      if (data.website || name.length < 2 || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name) || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return reply(400,"Please enter a valid name and email.");
      const sent = await fetch("https://api.resend.com/emails", {
        method:"POST",
        headers:{"Authorization":"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},
        body:JSON.stringify({from:env.RESEND_FROM,to:[TO],reply_to:email,subject:"New BONDPAY wallet application",text:"New wallet application\n\nName: "+name+"\nEmail: "+email+"\n\nSubmitted via the BONDPAY website."}),
        signal:AbortSignal.timeout(10000)
      });
      if (!sent.ok) { console.warn("Application mail provider status:",sent.status); return reply(502,"We could not send your application. Please try again or contact us by email."); }
      return reply(200,"Thank you! Your application has been submitted.",true);
    } catch { return reply(503,"We could not send your application. Please try again or contact us by email."); }
  }
};
