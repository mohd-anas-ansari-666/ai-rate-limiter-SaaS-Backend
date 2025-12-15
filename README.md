# 🚀 AI SaaS Backend (Production-Ready)

A **production-ready AI SaaS backend** built with **Node.js, Express, and Redis (Upstash)** that demonstrates how real AI products handle:

* API key authentication
* Plan-based rate limiting
* Token-based billing
* Usage analytics
* Simulated LLM inference
* Simulated payment gateway (Stripe-ready)

> ⚠️ LLM and payment systems are intentionally simulated to keep the project simple and extensible.
> You can plug in **OpenAI / Gemini / local LLMs** and **Stripe** without refactoring core logic.

---

## 🧠 Features

✅ API key generation

✅ Free / Pro subscription plans

✅ Rate limiting (plan-based)

✅ Token-based billing (per prompt)

✅ Usage & analytics tracking

✅ Redis-backed persistence

✅ ESM-safe dotenv handling

✅ Windows (PowerShell) & Linux compatible

---

## 🏗️ Tech Stack

* **Node.js** (ES Modules)
* **Express.js**
* **Upstash Redis**
* **dotenv**
* **PowerShell / curl** (for testing)

---

## 📁 Project Structure

```
ai-saas-backend/
├── src/
│   ├── index.js
│   ├── redis.js
│   ├── middleware/
│   │   ├── apiKey.js
│   │   ├── rateLimiter.js
│   ├── services/
│   │   ├── billing.js
│   │   ├── analytics.js
│   │   ├── llm.js
│   │   ├── payments.js
│   ├── routes/
│   │   ├── ai.js
│   │   ├── admin.js
├── .env
├── package.json
└── README.md
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
```

---

## 📦 Installation

```bash
npm install
```

---

## ▶️ Run the Server

```bash
node src/index.js
```

Expected output:

```text
🚀 AI SaaS Backend running on port 3000
✅ Redis connected
```

---

## 🧪 COMPLETE API TESTING GUIDE

> ⚠️ On Windows, PowerShell uses `Invoke-WebRequest` instead of real curl.
> Commands below are PowerShell-safe.

---

## 1️⃣ Create API Key (Admin)

**Endpoint**

```
POST /admin/create-key
```

**Command**

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/admin/create-key `
  -Method POST
```

**Response**

```json
{
  "apiKey": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "plan": "free"
}
```

📌 Save this API key — it is required for all AI requests.

---

## 2️⃣ Call AI API (Valid Request)

**Endpoint**

```
POST /api/ai
```

**Command**

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/api/ai `
  -Method POST `
  -Headers @{
    Authorization = "API_KEY"
    "Content-Type" = "application/json"
  } `
  -Body '{"prompt":"Explain transformers"}'
```

**Response**

```json
{
  "response": "🤖 AI Response:\nExplain transformers\n\n(LLM simulated)",
  "tokensUsed": 6
}
```

---

## 3️⃣ Missing API Key

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/api/ai `
  -Method POST `
  -Body '{"prompt":"test"}'
```

**Response**

```
401 API key required
```

---

## 4️⃣ Invalid API Key

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/api/ai `
  -Method POST `
  -Headers @{ Authorization="invalid_key" } `
  -Body '{"prompt":"test"}'
```

**Response**

```
403 Invalid API key
```

---

## 5️⃣ Rate Limiting (Free Plan)

Free plan allows **5 requests per minute**.

Run the same request **6 times quickly**:

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/api/ai `
  -Method POST `
  -Headers @{
    Authorization = "API_KEY"
    "Content-Type" = "application/json"
  } `
  -Body '{"prompt":"rate test"}'
```

**Response**

```json
{
  "error": "Rate limit exceeded"
}
```

---

## 6️⃣ Token Limit (Free Plan)

Free plan has **5,000 token limit**.

Send long prompts repeatedly:

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/api/ai `
  -Method POST `
  -Headers @{
    Authorization = "API_KEY"
    "Content-Type" = "application/json"
  } `
  -Body '{"prompt":"Explain transformers in extreme detail with math and examples"}'
```

Eventually:

```json
{
  "error": "Token quota exceeded"
}
```

---

## 7️⃣ Upgrade Plan (Simulated Payment)

**Endpoint**

```
POST /admin/upgrade
```

```powershell
Invoke-WebRequest `
  -Uri http://localhost:3000/admin/upgrade `
  -Method POST `
  -Headers @{ "Content-Type"="application/json" } `
  -Body '{"apiKey":"API_KEY"}'
```

**Response**

```json
{
  "success": true,
  "plan": "pro"
}
```

✅ Pro Plan Benefits:

* 60 requests / minute
* 100,000 token quota

---

## 8️⃣ Pro Plan Verification

After upgrade:

* No rate limit at 5 req/min
* Higher token usage allowed

---

## 📊 Redis Data Stored

Example Redis keys created:

```
apikey:<apiKey>
usage:<apiKey>:tokens
usage:<apiKey>:requests
analytics:<YYYY-MM-DD>:tokens
rate:<apiKey>
```

---

## 🧠 Design Decisions

* **Lazy Redis initialization** to avoid ESM + dotenv load-order issues
* **Token estimation** based on prompt length (LLM-agnostic)
* **Plan-based logic** centralized for easy Stripe integration
* **Stateless API** (fully Redis-backed)

---

## 💳 Stripe Integration (Future)

To add real payments:

* Replace `services/payments.js`
* Add Stripe webhooks
* No changes required to:

  * billing
  * rate limiting
  * analytics
  * AI logic

---

## 🚀 Roadmap

* [ ] Usage analytics API (`GET /admin/usage`)
* [ ] Stripe subscription billing
* [ ] Real LLM integration (OpenAI / Gemini / local)
* [ ] Next.js dashboard
* [ ] Production deployment (AWS / Railway / Fly.io)

---

## 📜 License

MIT License — free to use, modify, and monetize.

---

## 👨‍💻 Author

Built as a **real-world AI SaaS backend** for learning, scaling, and monetization.