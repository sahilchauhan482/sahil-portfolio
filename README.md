# Sahil Chauhan — Portfolio (SahilTech)

A fast, SEO-focused personal portfolio for **Sahil Chauhan (SahilTech)**, a Full-Stack Developer based in Mohali, India.

Built with **Astro 7**, React islands, Tailwind CSS, React Three Fiber, and Framer Motion. The site stays mostly static, with one on-demand server route for the Gemini-powered portfolio assistant.

---

## 🚀 Local development

```bash
npm install
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
npm run dev            # http://localhost:4321
```

Production build:

```bash
npm run build
```

For a full local test of the server route, use `npm run dev` (the Vercel adapter's server build is designed for Vercel's runtime).

`npm run lint` runs `astro check` (TypeScript + Astro diagnostics).

---

## 🔐 Environment variables

Copy `.env.example` to `.env` and fill in only what you need.

### Gemini AI chat (required for the chatbot)

```ini
GEMINI_API_KEY=your-key-from-google-ai-studio
GEMINI_MODEL=gemini-3.1-flash-lite
```

- Get a key from [Google AI Studio](https://aistudio.google.com/apikey).
- **Never** prefix the key with `PUBLIC_`. It is read only by `src/pages/api/chat.ts` on the server.
- `.env` is git-ignored. Do not commit it.
- `GEMINI_MODEL` is optional. `gemini-3.1-flash-lite` is the fast/cheap default; you can switch to another model available to your key (for example `gemini-3-flash-preview`) without changing code.

### Visitor globe (optional)

```ini
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Without these, the globe falls back gracefully.

---

## ✏️ Editing content

Almost everything lives in **[`src/lib/data.ts`](src/lib/data.ts)**: name, tagline, about, skills, experience, projects, services, FAQ, education, social links, and contact details.

- **Photo:** put your image at `public/profile.jpg`.
- **Résumé:** put your PDF at `public/resume.pdf`. The download button uses `site.resumeUrl`.
- **Projects:** each project has a `slug`, case-study content, `live` URL, and optional `github` URL. Pages are generated from this list.
- **Social links:** edit the `socials` array. LinkedIn and GitHub are the primary professional links.

---

## 🤖 AI chatbot architecture

- UI: `src/components/PortfolioChat.tsx`
- Server route: `src/pages/api/chat.ts` (`export const prerender = false`)
- Prompt + knowledge base: `src/lib/ai-context.ts`, built automatically from `src/lib/data.ts`
- Deploy adapter: `@astrojs/vercel` in `astro.config.mjs`

The browser calls `/api/chat`; the API key never reaches the browser. The route validates input, limits conversation length, applies a best-effort per-IP rate limit (20 requests / 10 minutes), and caps the model output. Every other page remains statically prerendered.

If `GEMINI_API_KEY` is missing, the chatbot returns a friendly "email Sahil" message instead of failing silently.

---

## ☁️ Deploying to Vercel

1. Push the repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. In **Project → Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` (Production, Preview, Development)
   - `GEMINI_MODEL` (optional)
   - Supabase variables if you use the visitor globe
4. Deploy. The Astro Vercel adapter writes `.vercel/output`, so `/api/chat` becomes a serverless function while all pages stay static.

> After changing environment variables in Vercel, trigger a new deployment so the function picks them up.

---

## 📁 Structure

```
src/
  pages/
    index.astro            # main one-page portfolio
    services.astro         # services page
    projects/[slug].astro   # project case studies
    api/chat.ts            # Gemini chat endpoint (server-side)
  components/              # Hero, About, Skills, Experience, Projects, FAQ, Contact,
                           # PortfolioChat, VisitorGlobe, 3D scenes, etc.
  layouts/Layout.astro     # SEO meta, JSON-LD, fonts
  lib/
    data.ts                # ⭐ all portfolio content
    ai-context.ts          # AI system prompt built from data.ts
    supabase.ts            # visitor globe client
public/                    # images, profile, resume, sitemap.xml, robots.txt
```

---

## 📈 SEO

- Static HTML for every page (no client-side-only content).
- JSON-LD graph: Person, ProfilePage, WebSite, ProfessionalService, FAQPage, BreadcrumbList, and SoftwareApplication for case studies.
- `public/sitemap.xml` with all pages, plus `robots.txt`.
- Canonical URL: `https://sahiltech.in/`.

After deploying, submit the sitemap in Google Search Console and request indexing for the homepage and `/services`.

---

## 📝 Notes

- The chatbot is an AI assistant, not Sahil. It answers from `data.ts` and redirects unknown or personal questions to email.
- Keep `GEMINI_API_KEY` server-side, set a budget/quota in Google AI Studio, and rotate the key if it is ever exposed.
- Ranking on your own name is realistic with schema + Search Console. Generic keywords need content and backlinks over time.
