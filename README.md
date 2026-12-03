# Fahd S.N — Developer Portfolio

A dark-first (with light theme), single-page portfolio built with React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Three Fiber, Lenis, Framer Motion and GSAP.

## Commands

```bash
npm i            # install
npm run dev      # local dev server → http://localhost:5173
npm run build    # typecheck + production build → dist/
npm run preview  # serve the production build locally
```

## Editing content — `src/data/data.ts`

**All text lives in one file.** Components only render what's in `src/data/data.ts`:

| Export | What it controls |
| --- | --- |
| `profile` | Name, role, city, email, phone, résumé path, Dev ID, company, client |
| `socials` | LinkedIn / GitHub / X. Leave `href: ''` to hide a link (X is hidden until you add a URL) |
| `stats` | Hero count-up stats |
| `nav` | Nav labels. Set `blogUrl` to show the Blog link |
| `hero`, `intro` | Hero copy, ID-card labels, intro gate text |
| `sections` | Section labels ("01 — About") and headings. `highlight` is the single gradient word |
| `about`, `services`, `experience` | About paragraphs and info cards, 6 services, timeline |
| `skills` | Skill categories and % values (the bars animate to these values) |
| `marquee` | Tech pills in the scrolling marquee |
| `education`, `workingStyles` | Degrees, working-style cards, counters |
| `projects` | Project cards. Add `liveUrl` / `sourceUrl` to show links; otherwise the card shows "Client project · Private". Add `image: '/images/projects/x.webp'` to replace the generated mock screenshot |
| `contact` | Contact copy, form labels, validation messages |
| `chatFAQ` | "Ask Fahd AI" greeting, suggestion chips, keyword intents and fallback |
| `footer`, `seo` | Footer links, copyright, meta title and description |

## Swapping résumé and OG image

- **Résumé:** put your PDF at `public/Resume.pdf` (the file name is case-sensitive on Vercel/Netlify; it must match `profile.resumeUrl`).
- **Social preview:** `public/og-image.png` (1200×630) is included. Its text comes from your profile; if you change your name, role or stack, regenerate it. Previews only work once `VITE_SITE_URL` is your real domain, because the tag needs an absolute URL.

## Site URL and SEO

1. Copy `.env.example` to `.env` and set `VITE_SITE_URL` (no trailing slash). It feeds the meta tags in `index.html`, the canonical/OG tags and the JSON-LD in `data.ts`.
2. The live URL is `https://fahdsn-portfolio.vercel.app`. It is set in `.env.production` (committed, so Vercel builds pick it up), `public/sitemap.xml` and `public/robots.txt`. If you move to a custom domain, change all three.

## Contact form

- With `VITE_CONTACT_ENDPOINT` empty, submitting opens the visitor's mail app with the message pre-filled, then shows a success toast and resets the form.
- To receive messages directly, set `VITE_CONTACT_ENDPOINT` to a JSON form endpoint such as Formspree. The form POSTs `{ name, email, message }` to it.

## Ask AI chat

`src/lib/chatEngine.ts` answers from `data.ts` with keyword/intent matching. It also recognises specific skills ("do you know Django?") and project names. To plug in an LLM, set `VITE_CHAT_API_URL` to an endpoint that accepts `{ message, history }` and returns `{ reply }`. Keep your API key on that server, never in the frontend. If the endpoint fails, the chat falls back to the local engine.

## Theme

- The default theme is **dark**, and first visits ignore the system preference.
- To make light the default, change `DEFAULT_THEME` in the inline script at the top of `index.html`.
- The user's choice is saved in `localStorage` under the key `theme`.
- Colour tokens for both themes are at the top of `src/index.css` (`:root` = light, `.dark` = dark).

> **Contrast note:** on the dark theme, gradient **text** uses lightened brand stops (`--grad-text`). The raw brand colours (#970578 / #233E91) are only ~2–2.5:1 on #08090C, which fails WCAG AA for large text. Gradient surfaces (buttons, borders, bars) still use the exact brand gradient.

## Motion and accessibility

- `prefers-reduced-motion` turns off Lenis, the 3D scene (a static gradient is shown instead), the marquee, count-ups and the horizontal pinned scroll (Projects becomes a swipeable carousel).
- The 3D background pauses when the tab is hidden, caps DPR at 1.5, uses a lighter grid on mobile, and dims to 60% behind About, Experience and Contact.
- Print styles hide the 3D background, grain, intro gate, nav and chat, and force light colours.

## Deploy

**Vercel:** import the repo. Framework preset: Vite. Build command `npm run build`, output directory `dist`. Add `VITE_SITE_URL` (and any optional env vars) in Project → Settings → Environment Variables.

**Netlify:** New site from Git. Build command `npm run build`, publish directory `dist`. Add the same env vars under Site settings → Environment variables.

This is a single page with hash links only, so no SPA rewrite rules are needed.

## Structure

```
src/
  data/data.ts             all content
  components/
    layout/                Nav, ThemeToggle, ScrollProgress, GrainOverlay, Footer, Seo
    intro/                 IntroGate, ParticleCanvas
    three/                 Background3D (lazy)
    sections/              Hero, About, Services, Experience, Skills, Education, Projects (lazy), Contact
    ui/                    SectionLabel, GradientHeading, Counter, Marquee, SkillBar, Reveal,
                           GlowCard, Icon, Avatar, AskAIChat (lazy), shadcn button/input
  hooks/                   useLenis, useReducedMotion, useInView, useCountUp, useTheme, useActiveSection
  lib/                     utils.ts, chatEngine.ts
public/                    favicon.svg, sitemap.xml, robots.txt, Resume.pdf, og-image.png
```
