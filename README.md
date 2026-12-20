# কি করবো AI
**আপনার সিদ্ধান্তের স্মার্ট সঙ্গী।**

বাংলা AI সহকারী ওয়েবসাইটের Frontend (React + Vite) এবং Cloudflare Worker Backend।

## GitHub-এ আপলোড
1. ZIP ফাইলটি কম্পিউটারে ডাউনলোড করে Extract/Unzip করুন।
2. GitHub-এর `ki-korbo-ai-4` Repository খুলুন।
3. `Add file` → `Upload files` চাপুন।
4. ZIP-এর ভেতরের ফাইল ও ফোল্ডারগুলো (যেমন `src`, `worker`, `package.json`, `index.html`) আপলোড করুন। ZIP ফাইলটিকে একা আপলোড করবেন না।
5. নিচে `Commit changes` চাপুন।

## Vercel-এ Frontend প্রকাশ
1. Vercel-এ GitHub দিয়ে লগইন করুন।
2. `Add New` → `Project` থেকে `ki-korbo-ai-4` Repository Import করুন।
3. Framework Preset: `Vite`
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy চাপুন।

## Cloudflare Worker Backend
1. Cloudflare Dashboard → Workers & Pages → Create Worker।
2. Worker Editor-এ `worker/index.js`-এর সম্পূর্ণ কোড বসিয়ে Deploy করুন।
3. Worker Settings → Variables and Secrets-এ `GEMINI_API_KEY` নামে Secret যোগ করুন। Google AI Studio থেকে নিজের Gemini API key তৈরি করুন। **API Key কখনো Frontend বা GitHub-এ লিখবেন না এবং ChatGPT-তে পাঠাবেন না।**
4. Worker-এর URL কপি করুন।
5. `src/config.ts` ফাইলে `https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev`-এর জায়গায় আপনার Worker URL বসান (শেষে `/api/analyze` যোগ করবেন না; অ্যাপ নিজেই যোগ করে)।
6. GitHub-এ পরিবর্তন Commit করুন; Vercel স্বয়ংক্রিয়ভাবে আবার Deploy করবে।

## লোকাল পরীক্ষা (ঐচ্ছিক)
Node.js 20+ ইনস্টল করে প্রজেক্ট ফোল্ডারে:
- `npm install`
- `npm run dev`

## নোট
- Frontend-এর ডিজাইন ও UI ডেমো-সদৃশ হতে পারে, কিন্তু AI উত্তর পেতে Cloudflare Worker এবং Gemini API key কনফিগার করতে হবে।
- কেনাকাটার লাইভ দাম/স্টক বা চিকিৎসা নির্ণয় এই অ্যাপ নিশ্চিত করে না। গুরুত্বপূর্ণ স্বাস্থ্য ও আর্থিক সিদ্ধান্তে যাচাই করুন।
