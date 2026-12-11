# Copy-paste prompts for AI help

Use any free AI chat (Claude, Gemini, ChatGPT). Always paste the **real code or error**, not a description.

## When something breaks (all members)
```
I'm a beginner building a Next.js 15 app (App Router, TypeScript, Tailwind v4).
I get this error:

[PASTE FULL ERROR]

Here is the file:

[PASTE FILE]

Explain in simple words what is wrong, then give me the full fixed file.
```

## Understand code you didn't write
```
Explain this file line by line like I'm a beginner. Tell me what it does and what would break if I deleted each part.

[PASTE FILE]
```

## Member 1: Frontend
**Change the design**
```
Here is my Next.js page using Tailwind CSS. Make it look more modern and friendly for teenagers
(rounded cards, a purple and orange palette, clear hierarchy). Keep all the logic and function names unchanged.
Return the complete file. Page:

[PASTE app/page.tsx]
```
**Add a new section**
```
Add a "Success stories" section with 3 example cards (clearly labeled as examples) to this page. Use Tailwind only, mobile-first.
```
**Make it mobile friendly**
```
Review this component for phone screens (360px wide). List every problem and give me the fixed code.
```

## Member 2: Backend + AI
**Improve the roadmap quality**
```
Here is my prompt for a business-roadmap generator for teenagers in India, and a bad output it gave.
Tell me why the output was weak and rewrite the prompt to fix it. Keep the JSON shape exactly the same.

PROMPT: [PASTE lib/prompt.ts]
BAD OUTPUT: [PASTE OUTPUT]
```
**Add Hindi support**
```
Modify my prompt builder so users can choose a language (English, Hindi, Marathi) and the AI writes all text values in that language while JSON keys stay in English.
```
**Handle errors**
```
Review this Next.js API route for beginner mistakes: missing error handling, security issues, and leaked secrets. Suggest fixes.

[PASTE app/api/roadmap/route.ts]
```

## Member 3: Data, Auth, Deploy
**Supabase problems**
```
I'm using Supabase with Row Level Security. This query returns an empty array even though rows exist, or gives an error:

[PASTE CODE AND ERROR]

Here are my table policies:

[PASTE supabase/schema.sql]
```
**Research trends faster**
```
I'm researching the business scope of [SKILL, e.g. video editing] for teenagers in India.
List: what services people pay for, which platforms to find clients, rough starting costs, and main risks.
For each claim, tell me what to search to verify it. Mark anything you are not sure about.
```
**Deployment fails**
```
My Vercel deployment failed with this build log:

[PASTE LOG]

What is wrong and what exactly should I change?
```

## Everyone: pitch and presentation
```
Write a 3-minute pitch for a project called Dreamfuel: an AI platform that turns teens' hobbies into businesses.Cover: the problem, our solution, how it works, who it's for, what we built in 2 days, and future plans.
Use simple, confident language. Here are our features: [PASTE LIST]
```