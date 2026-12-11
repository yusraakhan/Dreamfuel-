import trendsData from "@/data/trends.json";
import { BUDGET_LABELS, GOAL_LABELS, type UserInput } from "./types";

type Area = (typeof trendsData.areas)[number];

/** Find trend areas that match the user's skills or free text. */
export function matchAreas(input: UserInput): Area[] {
  const haystack = [...input.skills, input.extra].join(" ").toLowerCase();
  const hits = trendsData.areas.filter((a) =>
    a.keywords.some((k) => haystack.includes(k.toLowerCase()))
  );
  return hits.slice(0, 3);
}

/**
 * THE HEART OF THE PRODUCT.
 * Tune this prompt to improve every roadmap. Test with at least 5 different skill sets.
 */
export function buildPrompt(input: UserInput): string {
  const areas = matchAreas(input);
  const context = areas.length
    ? JSON.stringify(
        areas.map(({ keywords, verify_at, ...rest }) => rest),
        null,
        2
      )
    : "No curated notes matched. Use your general knowledge and say clearly when you are unsure.";

  const isMinor = input.age < 18;

  return `You are a practical, honest business mentor for teenagers and young adults in India.
Create a personalised business roadmap for this person.

USER PROFILE
- Name: ${input.name}
- Age: ${input.age}${isMinor ? " (under 18)" : ""}
- Skills / hobbies: ${input.skills.join(", ") || "not specified"}
- Extra details: ${input.extra || "none"}
- Starting budget: ${BUDGET_LABELS[input.budget]}
- Free time per week: ${input.hoursPerWeek} hours
- Goal: ${GOAL_LABELS[input.goal]}

CURATED MARKET NOTES (qualitative hints from our team; treat as context, not statistics)
${context}

RULES
1. Currency is Indian Rupees (₹). Stay within the stated budget. If the budget is ₹0, every tool and step must be free.
2. Prefer free tools (Canva, CapCut, Google Workspace, WhatsApp Business, Instagram, GitHub, Notion free plan, etc.).
3. The weekly schedule must add up to about ${input.hoursPerWeek} hours per week and must keep room for school/college/work. Do not overload the person.
4. Give 3 business ideas ranked from easiest to start to hardest. Explain why each fits THIS person's skills.
5. NEVER invent statistics, exact market sizes, percentages or guaranteed income figures. Use ranges only and label them as rough estimates. If you are not sure about a trend, say so.
6. No get-rich-quick language. Be realistic about how long things take.
7. Marketing: name the specific audience, where to find them, and what to post or say. Give concrete first actions.
8. The action roadmap must have 8 to 12 steps over about 8 weeks, each with a week number, in a sensible order (validate idea first, then build, then sell, then improve).
9. ${
    isMinor
      ? "The user is under 18. Include in safety_notes: involve a parent or guardian, an adult may need to be the legal owner or seller for payments, contracts, licences and bank accounts, never share personal details publicly, and protect study time."
      : "Include in safety_notes: check current legal and tax rules, keep personal and business money separate, and never share sensitive details publicly."
  }
10. Add a safety note that this is AI-generated guidance and not professional financial or legal advice.

OUTPUT
Return ONLY valid JSON, with no markdown and no text outside the JSON, matching exactly this shape:
{
  "summary": "2-3 sentence personal summary of the best path for this person",
  "ideas": [
    { "title": "", "description": "", "why_it_fits": "", "difficulty": "easy|medium|hard", "earning_potential": "rough range and what it depends on" }
  ],
  "budget_plan": {
    "total_needed": "e.g. ₹0 - ₹3,000",
    "breakdown": [ { "item": "", "cost": "", "free_alternative": "" } ],
    "funding_tips": [ "" ]
  },
  "weekly_schedule": [ { "day": "Mon", "activity": "", "hours": 1 } ],
  "target_audience": { "primary": "", "where_to_find": [ "" ], "pain_points": [ "" ] },
  "marketing_steps": [ { "title": "", "description": "", "free_tool": "" } ],
  "trends": { "headline": "", "growing": [ "" ], "risks": [ "" ], "opportunities": [ "" ] },
  "action_roadmap": [ { "week": 1, "title": "", "description": "" } ],
  "safety_notes": [ "" ]
}`;
}
