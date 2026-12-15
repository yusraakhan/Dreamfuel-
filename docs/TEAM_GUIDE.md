# Team Guide: 3 people, 2 days

Read this together first. Total time: about 2 focused days, 8 to 10 hours each day per person.

## Equal task split

| | **Member 1: Frontend** | **Member 2: Backend + AI** | **Member 3: Data, Auth, Deploy** |
|---|---|---|---|
| Owns | `app/` pages, `components/`, styles | `app/api/`, `lib/prompt.ts`, `lib/validate.ts` | `lib/storage.ts`, `lib/supabase.ts`, `supabase/`, `data/`, `app/login` |
| Day 1 | Landing, onboarding form, design look | Get Gemini working, test the prompt | Supabase project, tables, login, start trends research |
| Day 2 | Result page, dashboard, mobile polish | Prompt tuning, error handling, quality tests | Progress tracking, deploy, README, demo |
| Team role | Designs the 4 screens | Makes the AI answers good | Makes it live and safe |

Each person also: reviews one other person's work, and helps test.

---

## Step 0: Setup (all three, 1 hour, Day 1 morning)

### One person (the "repo owner") does this:
1. Create a GitHub account at github.com if needed.
2. Click **New repository**, name it `dreamfuel`, keep it **Private**, click Create.
3. Unzip the project. Open a terminal inside the `venture` folder:
   ```bash
   git init
   git add .
   git commit -m "Initial project"
   git branch -M main
   git remote add origin https://github.com/Afrin-Sheikh05/dreamfuel.git
   git push -u origin main
   ```
4. On GitHub: repo **Settings**, **Collaborators**, **Add people**, and add the other two.

### The other two:
```bash
git clone https://github.com/YOUR_USERNAME/venture.git
cd venture
npm install
cp .env.example .env.local
```
Everyone makes their own free Gemini key and puts it in `.env.local`. Do not share keys on chat.

### Everyone: check it runs
```bash
npm run dev
```
Open http://localhost:3000.

---

## Git rules (this prevents 90% of team disasters)

```bash
git checkout -b frontend        # Member 1 (use "backend" or "data" for the others)
# ...work, then:
git add .
git commit -m "Add onboarding form"
git push -u origin frontend
```
- Work on **your own branch**. Never push directly to `main`.
- On GitHub click **Compare & pull request**, then a teammate reviews and clicks **Merge**.
- Before you start each work session: `git checkout main && git pull`, then `git checkout your-branch && git merge main`.
- **Only edit files you own.** If you must edit someone else's file, tell them first.
- Changing `lib/types.ts`? Message the group first. Everything uses it.
- If you get a merge conflict, stay calm: paste the conflict into an AI chat and ask how to resolve it.

---

## Day 1 plan

| Time | Member 1 (Frontend) | Member 2 (Backend + AI) | Member 3 (Data/Auth) |
|---|---|---|---|
| 9:00 to 10:00 | Setup together | Setup together | Setup together |
| 10:00 to 1:00 | Restyle landing page (`app/page.tsx`), brand colors and wording. Check the form on a phone-sized window | Run `npm run dev`, submit the form, get a real roadmap. Read `lib/prompt.ts` fully | Create Supabase project, run `supabase/schema.sql`, add keys to `.env.local` |
| 2:00 to 6:00 | Polish onboarding form. Add your own skill options | Test the prompt with **5 different skill sets** (drawing, coding, cooking, music, fitness). Note bad answers, improve the prompt | Test signup/login. Research and expand `data/trends.json` (see below) |
| 6:00 to 7:00 | **All:** merge branches, test full flow together | | |

### Member 3: researching trends (important)
AI can be out of date, so `data/trends.json` gives it real context. For each skill area:
1. Search the skill on **trends.google.com**, region India, last 12 months.
2. Search it on YouTube and Instagram to see what creators in that niche do.
3. Check Fiverr, Etsy or Upwork listings to see what people pay for.
4. Update `growth_signals`, `monetization`, `risks` in plain words. **Do not write statistics you cannot source.**
5. Update `last_reviewed`.
Add more areas by copying a block.

---

## Day 2 plan

| Time | Member 1 (Frontend) | Member 2 (Backend + AI) | Member 3 (Data/Auth) |
|---|---|---|---|
| 9:00 to 1:00 | Improve `RoadmapView.tsx`: visuals, icons, spacing. Mobile check on a real phone | Handle edge cases: weird inputs, other languages, 14-year-old vs 22-year-old. Improve output quality | Confirm roadmaps and progress save to Supabase when logged in. Fix login bugs |
| 2:00 to 4:00 | **All:** merge, full test, bug list, fix bugs | | |
| 4:00 to 6:00 | Final polish, favicon, screenshots | Final prompt check | **Deploy to Vercel**, add env vars, test live link on phones |
| 6:00 to 7:00 | **All:** demo practice (see `docs/DEMO_SCRIPT.md`) | | |

---

## Test checklist (before you call it done)

- [ ] Landing page loads, buttons work
- [ ] Form shows errors for empty fields
- [ ] Roadmap generates for a teen with ₹0 budget (all steps must be free)
- [ ] Roadmap generates for a 22-year-old with ₹25,000+
- [ ] All 6 tabs show content
- [ ] Ticking steps changes the progress bar, and it stays after refresh
- [ ] Sign up, log out, log in works
- [ ] Logged in on a second browser shows the same roadmaps
- [ ] Works on a phone screen
- [ ] No API key visible anywhere in the code on GitHub
- [ ] Live Vercel link works

## If you fall behind, cut in this order
1. Google login (email login is enough)
2. Dashboard progress bars
3. Print/PDF button
4. Login entirely (the app already works with browser storage)

Never cut: the form, the roadmap, the safety notes.

## Ideas for extra features (only if you have spare time)
- Hindi and other language option (add "Respond in Hindi" to the prompt)
- Success stories page
- Mentor Q&A chat box using the same Gemini API
- Share a roadmap with a parent via link
- Weekly reminder emails (Supabase edge functions)

## How to use AI to build faster
See `docs/AI_PROMPTS.md` for copy-paste prompts. Golden rule: when something breaks, copy the **full error message** and the **file** into the AI and ask "explain what is wrong and give me the fixed file."
