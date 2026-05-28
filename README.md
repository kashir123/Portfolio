# Kashir Waseem — Portfolio

A static Next.js portfolio with a single serverless contact endpoint. Designed to live on Vercel's free tier with a minimal supporting stack: Resend for email, Cloudflare Turnstile for bot protection, Upstash Redis for rate limiting.

**Total cost: £0/year free-tier, ~£8/year with a custom `.dev` domain.**

---

## 1 · Local setup

Prerequisites: Node 20+ and a package manager (npm/pnpm/yarn).

```bash
git clone <your-repo-url> kashir-portfolio
cd kashir-portfolio
npm install
cp .env.example .env.local
npm run dev
```

The app boots at <http://localhost:3000>.

Without the third-party services configured (no Resend key, no Turnstile, no Upstash) you can still develop the UI — the contact form falls back to permissive dev mode and prints warnings, but won't actually email or rate-limit.

---

## 2 · Provision the three free services

You need accounts at all three. None require a payment card on signup.

### 2.1 Resend — email delivery

1. Sign up at <https://resend.com> (free: 100 emails/day, 3 000/month).
2. **API Keys → Create API Key** — name it `portfolio-prod`. Copy the value to `RESEND_API_KEY`.
3. **Domains → Add Domain** (optional but recommended). Resend gives you a few DNS records to add to your domain registrar. Once verified you can send from any address `@yourdomain.com`. Until verified, send from the default `onboarding@resend.dev`.
4. Set:
   - `CONTACT_TO_EMAIL` → your real inbox.
   - `CONTACT_FROM_EMAIL` → `Portfolio <onboarding@resend.dev>` (or your verified sender).

### 2.2 Cloudflare Turnstile — bot protection

1. Sign up at <https://dash.cloudflare.com>. Free, no card.
2. **Turnstile → Add site**. Domain: `vercel.app` works for the default deploy. Add your custom domain later too.
3. **Widget mode: Managed**. Copy:
   - Site key → `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - Secret key → `TURNSTILE_SECRET_KEY`

### 2.3 Upstash Redis — rate limiting

1. Sign up at <https://upstash.com>. Free tier: 10 000 commands/day, 256 MB.
2. **Create Database → Redis**. Region: pick `eu-west-1` (Ireland) for lowest latency from the UK.
3. From the database page, copy:
   - REST URL → `UPSTASH_REDIS_REST_URL`
   - REST token → `UPSTASH_REDIS_REST_TOKEN`

---

## 3 · Deploy to Vercel

### 3.1 Push to GitHub

```bash
git init && git add . && git commit -m "feat: initial portfolio"
gh repo create kashir-portfolio --public --source=. --push  # or via web UI
```

### 3.2 Import in Vercel

1. Sign up at <https://vercel.com> with GitHub.
2. **Add New → Project → Import** your repo.
3. Framework: Next.js (auto-detected).
4. **Environment Variables** — paste in everything from `.env.local`:

   | Name | Source |
   |---|---|
   | `RESEND_API_KEY` | Resend dashboard |
   | `CONTACT_TO_EMAIL` | your inbox |
   | `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` |
   | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile |
   | `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile |
   | `UPSTASH_REDIS_REST_URL` | Upstash |
   | `UPSTASH_REDIS_REST_TOKEN` | Upstash |

5. **Deploy**. After ~90 seconds you'll have a URL like `kashir-portfolio.vercel.app`. That URL is live, indexed, and free.

### 3.3 Smoke-test in prod

- Open the URL.
- Scroll through every section — they should all render.
- Submit the contact form. Within 60 seconds you should receive the test email at the inbox in `CONTACT_TO_EMAIL`.
- Submit again four times in a row — the fourth or fifth attempt should return a 429 (rate-limited).

---

## 4 · Custom domain (optional, ~£7–£10/year)

1. Buy a domain. Recommended: **Porkbun** (cheapest legit registrar, free WHOIS privacy, free SSL). `kashirwaseem.dev` or `.engineer` runs about £7–£10/year.
2. In Vercel → **Project → Settings → Domains** → add your domain.
3. Vercel shows you two DNS records (A + CNAME, or just CNAME for subdomain). Paste those into Porkbun's DNS panel.
4. SSL provisioning takes 5–60 minutes; Vercel handles it automatically.
5. **Update `metadataBase` in `src/app/layout.tsx`** from `https://kashir-waseem.vercel.app` to your real domain so OpenGraph/Twitter previews use the right URL.

---

## 5 · Vercel "personal use" caveat

The Vercel Hobby tier is technically "personal, non-commercial". A job-hunting portfolio sits in a grey area — most engineers use it without issue, and Vercel hasn't enforced this against portfolios. If you want zero ambiguity:

- **Alternative: Cloudflare Pages + Pages Functions** — totally free, no commercial restriction, unlimited bandwidth on the free tier. Slightly more setup; the Next.js adapter is `@cloudflare/next-on-pages`. Documented separately if you decide to go that route.

---

## 6 · Routine maintenance

- **Adding work entries:** edit `src/lib/data.ts` and redeploy.
- **Adding real testimonials:** replace the `placeholder: true` items in `data.testimonials` with real quotes; remove the placeholder badge automatically as the field disappears.
- **Updating CV:** edit the data file — every section reads from there.
- **Adding a portrait photo:** drop `portrait.jpg` into `public/`, then in `src/components/about-section.tsx` swap the placeholder `<div>` for `<Image src="/portrait.jpg" alt="Kashir Waseem" width={520} height={650} priority />`.
- **Monitoring:** Vercel dashboard → **Logs**. Structured JSON makes it grep-friendly.

---

## 7 · File map

```
src/
  app/
    layout.tsx              · fonts, metadata, root <html>
    page.tsx                · composes the sections
    globals.css             · Tailwind v4 + design tokens
    api/contact/route.ts    · POST endpoint — Zod → honeypot → Turnstile → rate-limit → Resend
  components/
    nav.tsx                 · sticky blur nav
    hero.tsx                · oversized display name + stats
    marquee-divider.tsx     · scrolling tech keywords
    work-section.tsx        · case-study cards
    about-section.tsx       · portrait + Fraunces statements
    services-section.tsx    · 2×2 grid
    process-section.tsx     · 4-step track
    stack-terminal.tsx      · terminal-window stack listing
    worked-with.tsx         · 5-cell organisations row
    testimonials.tsx        · 3 quote cards (placeholders until filled)
    contact-section.tsx     · "Let's talk." giant heading + rows + form
    contact-form.tsx        · client component, the only one
    footer.tsx              · copyright + typography credit
    section-header.tsx      · shared label + heading helper
  lib/
    data.ts                 · typed CV content — single source of truth
    schemas.ts              · Zod schemas shared by client + server
    rate-limit.ts           · Upstash sliding-window helper
    turnstile.ts            · Cloudflare verify with timeout
```
