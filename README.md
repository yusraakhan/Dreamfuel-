# Dreamfuel

A platform that helps teens and young adults turn their hobbies, skills and passions into a business. The user fills a short form and the AI generates a personal roadmap with:

- Business ideas matched to their skills
- Starting budget with free alternatives
- A weekly time plan
- Target audience and marketing steps
- Market trends, risks and opportunities
- A week-by-week action plan with a progress tracker

Built with 100% free tools: **Next.js, Tailwind CSS, Supabase, Google Gemini API, Vercel, GitHub.**

---

## 1. Run it on your computer (15 minutes)

### Install once
1. **Node.js LTS**: https://nodejs.org (download the LTS version)
2. **Git**: https://git-scm.com
3. **VS Code**: https://code.visualstudio.com

Check they work. Open a terminal and run:
```bash
node -v
git --version
```

### Start the project
```bash
cd venture
npm install
cp .env.example .env.local      # Windows (cmd): copy .env.example .env.local
```

### Get your free Gemini key
1. Go to https://aistudio.google.com/apikey and sign in with Google.
2. Click **Create API key**, then copy it.
3. Open `.env.local` and paste it: `GEMINI_API_KEY=your_key_here`

### Run
```bash
npm run dev
```
Open http://localhost:3000. You can already create roadmaps. They save in your browser. Supabase is optional for now.

---

## 2. Turn on accounts and cloud saving (Supabase)

1. Go to https://supabase.com, sign up, click **New project** (free plan). Choose a region near you (Mumbai if available) and save the database password.
2. Wait about 2 minutes for it to finish setting up.
3. Left menu, **SQL Editor**, **New query**. Paste all of `supabase/schema.sql` and click **Run**. This creates the tables and the security rules.
4. Left menu, **Project Settings**, **API**. Copy the **Project URL** and the **anon public key** into `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```
5. Restart `npm run dev`. A **Log in** button now appears in the top bar.
6. In Supabase, **Authentication**, **Providers**: Email is on by default. For quick testing, you can turn off **Confirm email** under Authentication, Sign In / Up.
7. Optional Google login: Authentication, Providers, Google. It needs a Google Cloud OAuth client. Skip it if you are short on time.

When logged in, roadmaps and progress save to the database and sync across devices.

---

## 3. Deploy for free (Vercel)

1. Push the code to GitHub (see `docs/TEAM_GUIDE.md`).
2. Go to https://vercel.com, sign in with GitHub, click **Add New Project**, and import your repo.
3. Before clicking Deploy, open **Environment Variables** and add all four from `.env.local`:
   `GEMINI_API_KEY`, `GEMINI_MODEL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**. In about a minute you get a public link.
5. If you use login: in Supabase, Authentication, URL Configuration, set **Site URL** to your Vercel link and add it to **Redirect URLs**.

Every time you push to the `main` branch, Vercel redeploys automatically.

---

## 4. Project map (who owns what)

```
app/
  page.tsx                 Landing page                    (Member 1)
  onboarding/page.tsx      The form + loading screen       (Member 1)
  roadmap/page.tsx         Result page                     (Member 1)
  dashboard/page.tsx       Saved roadmaps + progress       (Member 1)
  login/page.tsx           Sign up / log in                (Member 3)
  api/roadmap/route.ts     Calls Gemini, validates output  (Member 2)
  layout.tsx, globals.css  Page frame and styles           (Member 1)
components/
  Navbar.tsx               Top bar with login state        (Member 1)
  RoadmapView.tsx          Tabs showing the roadmap        (Member 1)
lib/
  prompt.ts                THE AI PROMPT, tune this        (Member 2)
  validate.ts              Input and AI-output checks      (Member 2)
  types.ts                 Shared data shapes              (everyone, tell the others before changing)
  storage.ts               Save/load: browser + Supabase   (Member 3)
  supabase.ts              Database client                 (Member 3)
data/trends.json           Hand-researched trend notes     (Member 3)
supabase/schema.sql        Database tables + security      (Member 3)
docs/                      Team guide, AI prompts, demo    (everyone)
```

## 5. How the pieces connect

```
Browser (form) --POST--> /api/roadmap --> Gemini AI --> JSON roadmap
        |                                                  |
        v                                                  v
  storage.ts  <------------ saved result ------------ result page
   |      |
   |      +--> localStorage (always)
   +---------> Supabase (when logged in)
```

## 6. Common problems

| Problem | Fix |
|---|---|
| "Server is missing GEMINI_API_KEY" | Add it to `.env.local`, then stop and restart `npm run dev` |
| "AI configuration problem" | Wrong key or model name. Check the current model names in Google AI Studio and set `GEMINI_MODEL` |
| "Free AI limit was reached" | Free tier limits. Wait a few minutes. Limits change, so check AI Studio |
| Roadmap not found after login | Roadmaps made while logged out stay in that browser only |
| Login does nothing | Confirm the schema ran and the two Supabase vars are set, then restart |
| `npm run dev` fails | Run `npm install` again. Make sure Node is version 18.18 or newer |

## 7. Safety and honesty checklist (do not skip)

- The footer and every roadmap say this is **not professional financial or legal advice**.
- Under-18 users get notes about involving a parent or guardian.
- The AI is told **not to invent statistics**. Keep it that way.
- Never commit `.env.local`. If a key leaks, delete it in AI Studio or Supabase and make a new one.
- Collect as little personal data as possible.
