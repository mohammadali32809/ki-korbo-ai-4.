export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json; charset=UTF-8"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      return new Response(JSON.stringify({ ok: true, service: "ki-korbo-ai-api" }), { headers: cors });
    }
    if (url.pathname !== "/api/analyze") {
      return new Response(JSON.stringify({ success: true, message: "কি করবো AI Backend চালু আছে।" }), { headers: cors });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "POST request প্রয়োজন।" }), { status: 405, headers: cors });
    }
    try {
      const body = await request.json();
      const problem = String(body.problem || "").trim();
      if (problem.length < 12 || problem.length > 3000) {
        return new Response(JSON.stringify({ error: "প্রশ্ন ১২ থেকে ৩০০০ অক্ষরের মধ্যে লিখুন।" }), { status: 400, headers: cors });
      }
      if (!env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({ error: "Backend-এ Gemini API key সেট করা হয়নি।" }), { status: 500, headers: cors });
      }
      const prompt = `তুমি বাংলাদেশের মানুষের জন্য 'কি করবো AI' নামের বাংলা AI সহকারী। প্রশ্নের ধরন বুঝে বাস্তবসম্মত, নিরপেক্ষ ও সহজ বাংলায় উত্তর দাও। সিদ্ধান্তমূলক প্রশ্ন হলে ৩টি বিকল্প, প্রতিটির সুবিধা-অসুবিধা-ঝুঁকি, সুপারিশ এবং ধাপে ধাপে করণীয় দাও। কেনাকাটা বা দামের প্রশ্ন হলে লাইভ তথ্য না থাকলে দাম বানিয়ে বলবে না; তথ্যের সীমাবদ্ধতা জানাবে। ওষুধের প্রশ্নে রোগ নির্ণয় বা প্রেসক্রিপশন দেবে না; জেনেরিক, ব্যবহার, সতর্কতা ও চিকিৎসকের পরামর্শের প্রয়োজন স্পষ্ট করবে। প্রশ্ন: ${problem}`;
      const apiResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + env.GEMINI_API_KEY, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const result = await apiResponse.json();
      if (!apiResponse.ok) {
        return new Response(JSON.stringify({ error: result.error?.message || "AI সেবা এখন পাওয়া যাচ্ছে না।" }), { status: 502, headers: cors });
      }
      const answer = result.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\n") || "";
      return new Response(JSON.stringify({ answer }), { headers: cors });
    } catch {
      return new Response(JSON.stringify({ error: "সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।" }), { status: 500, headers: cors });
    }
  }
};