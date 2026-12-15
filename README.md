# Dreamfuel — Fuel Your Inner Spark

> **Fuel your inner Spark.**
> A youth-safe entrepreneurship launchpad that helps teenagers and young adults transform their hobbies and skills into structured, ₹0-friendly business roadmaps—without risking their school, college, or exam schedules.

Built with 100% free-tier tools: **Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Google Gemini API · Supabase · Vercel · GitHub**

---

## Key Features

### 1. Guided Onboarding & Multilingual Voice Input
- **2-Minute Onboarding (`/onboarding`):** Collects skills/hobbies (up to 8 presets + custom description), age (10–40), starting budget (`₹0`, `Under ₹5,000`, `₹5,000 – ₹25,000`, `Above ₹25,000`), realistic weekly free hours, and goal (`Earn side income`, `Build a full business`, `Learn and explore`).
- **Voice-to-Text (`lib/useVoice.ts`):** Hands-free browser speech input (`SpeechRecognition` / `webkitSpeechRecognition`) in **English, Hindi, Urdu, and Marathi**.

### 2. Interactive Landing Page (`/`)
- **Starting Modes (Vibe Picker):** Preview how plans adapt across **₹0 Budget**, **Weekend Builder**, and **Growth Mode**.
- **Sample Hobby-to-Business Blueprints:** Interactive pop-up demos for **Art & Painting**, **Photography**, and **Sports & Fitness** showing revenue streams, ₹0 steps, marketing moves, and unit profit math.

### 3. 7-Tab Business Roadmap Workspace (`/roadmap?id=...`)
Every generated roadmap is organized into seven structured tabs (`components/RoadmapView.tsx`):
1. **Ideas:** 3 skill-matched business ideas ranked by difficulty (`easy`, `medium`, `hard`) with rough earning potential.
2. **Budget:** Estimated starting cost in ₹, itemised breakdown, and **free tool alternatives** (Canva, WhatsApp Business, Google Forms, etc.).
3. **Time Plan:** Weekly schedule respecting school, college, and rest hours.
4. **Marketing:** Target audience, where to find them, pain points, and concrete first actions with free tools.
5. **Trends:** Market headline, growing signals, opportunities, and risks.
6. **Action Plan:** 8–12 step week-by-week checklist with progress tracking and inline AI mentor help.
7. **Price Calculator:** Deterministic break-even and profit calculator.

### 4. Fuel — AI Mentor Chatbot (3 Touchpoints)
- **Floating Fuel (`components/FloatingFuel.tsx`):** Always-available site-wide assistant in the bottom-right corner for quick startup and navigation questions.
- **Inline Step Coach (`components/StepMentorChat.tsx`):** Embedded inside every Action Plan step with quick prompts (*"Explain this step"*, *"Make it cheaper"*, *"I have no time this week"*).
- **Strategy Advisor (`components/MentorChat.tsx`):** Full roadmap-aware mentor at the bottom of the plan that tracks progress percentage.
- **Safety & Rate Limiting (`/api/mentor`):** Capped at 15 requests/min per IP, forbids invented statistics or risky financial advice, and reminds under-18 users to involve a parent/guardian.

### 5. Grounded AI & Strict Validation
- **11 Curated Skill Briefs (`data/trends.json`):** Injects qualitative market notes (Design, Video Editing, Coding, Content Creation, Handmade Crafts, Tutoring, Photography, Music, Fitness/Sports, Cooking/Baking, Gaming) into the prompt (`lib/prompt.ts`).
- **Model Fallback & Schema Checks (`/api/roadmap`, `lib/validate.ts`):** Sanitizes inputs, automatically falls back between Gemini models on temporary server errors, validates required JSON fields, and normalizes missing arrays so the UI never crashes.

### 6. Deterministic Break-Even Calculator (`components/BreakEven.tsx`)
- Runs all financial math deterministically in TypeScript (never guessed by the AI).
- Computes **Profit per Sale**, **Profit Margin (%)**, **Break-Even Units**, and **Units to Reach Profit Goal** from unit cost, selling price, set-up costs, and target profit.

### 7. Weekly Adaptive Check-In (`components/WeeklyCheckin.tsx` & `/api/checkin`)
- Students share what they finished or if they had a busy week (e.g. college exams).
- Fuel updates the `action_roadmap` for the next week, carrying unfinished tasks forward and lightening the workload when needed.

### 8. Gamification, Founder Ladder & Progress Certificate
- **5-Stage Founder Ladder (`lib/levels.ts`):** *Discover (0%) → Validate (20%) → Launch (40%) → Operate (60%) → Grow (80%)*.
- **XP, Streaks & Badges (`lib/gamification.ts`, `components/ProgressCard.tsx`):** Awards `+10 XP` per completed step and `+50 XP` weekly bonus, tracks daily streaks, and unlocks 5 badges (*First Step*, *On a Roll*, *3-Day Streak*, *Weekly Warrior*, *Week Complete*).
- **Printable Certificate (`/certificate`):** Generates a **Certificate of Progress** with PDF print/save support.

### 9. Offline-First Storage, Cloud Sync & Public Sharing
- **Dual Storage (`lib/storage.ts`):** Works immediately without an account using browser `localStorage`, and syncs seamlessly to **Supabase PostgreSQL** when logged in.
- **Read-Only Public Links (`/r/[id]`):** Users can toggle public sharing to share a read-only roadmap link with mentors or parents while keeping personal email details hidden.

### 10. Built-In Youth Safety & Honesty Guardrails
- Clear disclaimers that outputs are AI-generated guidance, not professional financial or legal advice.
- Automatic parent/guardian involvement reminders for users under 18 (payments, contracts, UPI, FSSAI/legal compliance).
- Strict prompt rules against fabricated statistics or get-rich-quick claims.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| **AI Engine** | Google Gemini API (`@google/genai`) |
| **Database & Auth** | Supabase (PostgreSQL + Row-Level Security + Email/Google Auth) |
| **Offline Storage** | Browser `localStorage` |
| **Deployment** | Vercel & GitHub |

---

## Project Structure

```text
├── app/
│   ├── api/
│   │   ├── checkin/route.ts       # Weekly adaptive roadmap updates
│   │   ├── mentor/route.ts        # Fuel AI mentor endpoint (rate-limited)
│   │   └── roadmap/route.ts       # Roadmap generation + model fallback
│   ├── certificate/page.tsx       # Printable Certificate of Progress
│   ├── dashboard/page.tsx         # Saved roadmaps, XP & progress overview
│   ├── login/page.tsx             # Email & Google OAuth login (Supabase)
│   ├── onboarding/page.tsx        # Guided form + voice input
│   ├── r/[id]/page.tsx            # Public read-only shared roadmap view
│   ├── roadmap/page.tsx           # 7-tab roadmap workspace + check-in + mentor
│   ├── team/page.tsx              # Team & mentor showcase page
│   ├── globals.css                # Theme variables & utility styles
│   ├── layout.tsx                 # Root layout, Navbar, FloatingFuel & footer
│   └── page.tsx                   # Landing page (Starting Modes & Sample Demos)
├── components/
│   ├── BreakEven.tsx              # Deterministic ₹ pricing & break-even calculator
│   ├── FloatingFuel.tsx           # Site-wide floating AI coach
│   ├── MentorChat.tsx             # Bottom-of-roadmap strategy chat
│   ├── Navbar.tsx                 # Top navigation bar with auth state
│   ├── ProgressCard.tsx           # XP, level, streak & badges display
│   ├── RoadmapView.tsx            # 7-tab roadmap viewer
│   ├── StepMentorChat.tsx         # Per-step inline Fuel assistant
│   └── WeeklyCheckin.tsx          # Weekly reflection & plan adaptation form
├── data/
│   └── trends.json                # 11 curated qualitative skill-trend briefs
├── lib/
│   ├── gamification.ts            # XP, streaks & badge awarding logic
│   ├── levels.ts                  # 5-stage Founder Ladder definitions
│   ├── prompt.ts                  # Gemini prompt builder + trend matching
│   ├── storage.ts                 # localStorage + Supabase sync layer
│   ├── supabase.ts                # Browser Supabase client
│   ├── types.ts                   # Shared TypeScript interfaces & labels
│   ├── useVoice.ts                # Web Speech API hook
│   └── validate.ts                # Input sanitization & AI JSON validation
├── supabase/
│   └── schema.sql                 # Database tables, triggers & RLS policies
└── docs/
    ├── AI_PROMPTS.md              # Team AI helper prompts
    ├── DEMO_SCRIPT.md             # Presentation & fallback script
    └── TEAM_GUIDE.md              # Git workflow & 2-day build guide
