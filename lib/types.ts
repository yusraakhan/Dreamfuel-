// Shared types. Frontend, backend and database code all use these.
// If you change the AI output shape, change it here AND in lib/prompt.ts AND lib/validate.ts.

export interface UserInput {
  name: string;
  age: number;
  skills: string[]; // e.g. ["drawing", "video editing"]
  extra: string; // free text: "I also like anime and gaming"
  budget: "0" | "under_5000" | "5000_25000" | "above_25000";
  hoursPerWeek: number;
  goal: "side_income" | "full_business" | "learn";
}

export interface Idea {
  title: string;
  description: string;
  why_it_fits: string;
  difficulty: "easy" | "medium" | "hard";
  earning_potential: string;
}

export interface Roadmap {
  summary: string;
  ideas: Idea[];
  budget_plan: {
    total_needed: string;
    breakdown: { item: string; cost: string; free_alternative: string }[];
    funding_tips: string[];
  };
  weekly_schedule: { day: string; activity: string; hours: number }[];
  target_audience: {
    primary: string;
    where_to_find: string[];
    pain_points: string[];
  };
  marketing_steps: { title: string; description: string; free_tool: string }[];
  trends: {
    headline: string;
    growing: string[];
    risks: string[];
    opportunities: string[];
  };
  action_roadmap: { week: number; title: string; description: string }[];
  safety_notes: string[];
}

export interface SavedRoadmap {
  id: string;
  input: UserInput;
  result: Roadmap;
  created_at: string;
}

export const BUDGET_LABELS: Record<UserInput["budget"], string> = {
  "0": "₹0 (no money)",
  under_5000: "Under ₹5,000",
  "5000_25000": "₹5,000 – ₹25,000",
  above_25000: "Above ₹25,000",
};

export const GOAL_LABELS: Record<UserInput["goal"], string> = {
  side_income: "Earn side income",
  full_business: "Build a full business",
  learn: "Learn and explore",
};
// --- Added for Yusra's AI Modes & Aptitude ---
export type AptitudeDimension = "Creative" | "Analytical" | "Persuasion" | "Builder" | "Operations";

export type AptitudeResult = {
  topStrengths: AptitudeDimension[];
  scores: Record<AptitudeDimension, number>;
  recommendedSkills: string[];
  personaTitle: string;
  summary: string;
  completedAt: string;
};

export type FuelMode = "coach" | "social" | "competitor";

export type FunSkillPick = {
  title: string;
  category: "Zero-Cost Hobby" | "Movie / Series" | "Book / Story";
  skillTaught: string;
  whyItWorks: string;
  actionChallenge: string;
};
// --- ChatGPT-style Fuel Chat History ---

export type ChatMessage = {
  role: "user" | "fuel";
  text: string;
  created_at: string;
};

export type ChatThread = {
  id: string;
  title: string;
  mode: FuelMode;
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
};