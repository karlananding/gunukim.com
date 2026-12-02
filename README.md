# gunukim.com — Portfolio Hub & AI Assistant

Next.js 16 (App Router, TypeScript, Tailwind v4) portfolio for Gunu Kim with a Gemini-powered chatbot grounded in the resume and projects data.

## Structure

| Path | Purpose |
| --- | --- |
| `data/resume.md`, `data/projects.json` | Grounding sources (single source of truth) |
| `prompts/system_prompt.txt` | Assistant persona and rules |
| `public/Gunu_Kim_Resume.pdf` | Downloadable resume (backup in `data/`) |
| `app/page.tsx` | Portfolio hub (projects rendered from `data/projects.json`) |
| `components/chat-widget.tsx` | Floating streaming chat UI |
| `app/api/chat/route.ts` | Chat API: Zod validation, IP rate limit, Gemini streaming |
| `lib/gemini.ts` | `@google/genai` client and model selection |
| `lib/grounding.ts` | Builds `systemInstruction` (persona + guardrails + sources) |
| `lib/rate-limit.ts` | In-memory sliding window, 15 req/min/IP |

## Setup

```bash
cp .env.example .env.local   # add GEMINI_API_KEY
npm install
npm run dev
```

Set `GEMINI_MODEL=gemini-3.5-flash-lite` for lower latency (default: `gemini-4-hydrogen`).

## Deploy (Vercel)

Add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) in Project Settings → Environment Variables. `next.config.ts` uses `outputFileTracingIncludes` so `data/` and `prompts/` ship with the `/api/*` functions.

The rate limiter is per instance; swap in Upstash Redis (`@upstash/ratelimit`) for global limits.
