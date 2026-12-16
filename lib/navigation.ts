export type NavItem = {
  label: string;
  href: string;
  desc?: string;
};

export const NAV_GROUPS: {
  build: NavItem[];
  tests: NavItem[];
  toolkit: NavItem[];
  documents: NavItem[];
} = {
  build: [
    {
      label: "Build Studio",
      href: "/build",
      desc: "Explore roadmaps & builder options",
    },
    {
      label: "Example Roadmaps",
      href: "/roadmaps",
      desc: "Real hobby-to-business blueprints",
    },
    {
      label: "AI Roadmap Builder",
      href: "/onboarding",
      desc: "Custom 8-week ₹0-friendly plan",
    },
  ],
  tests: [
    {
      label: "All Tests Hub",
      href: "/tests",
      desc: "Career, Aptitude, Personality & Grit",
    },
    {
      label: "Aptitude & Skill Discovery",
      href: "/aptitude",
      desc: "2-min quiz to uncover strengths",
    },
    {
      label: "Career & Passion (RIASEC)",
      href: "/tests#career",
      desc: "Holland Code & Ikigai career fit",
    },
    {
      label: "Personal Growth (OCEAN)",
      href: "/tests#personality",
      desc: "Big Five & VIA character strengths",
    },
    {
      label: "Resilience & Grit Scale",
      href: "/tests#resilience",
      desc: "Passion, perseverance & bounce-back",
    },
  ],
  toolkit: [
    {
      label: "All 9 Execution Tools",
      href: "/toolkit",
      desc: "Open the complete founder toolkit",
    },
    {
      label: "Focus Timers",
      href: "/timers",
      desc: "Pomodoro, 52/17 & Flowtime",
    },
    {
      label: "Founder Workspace",
      href: "/workspace",
      desc: "Notes, checklists & pitch drafts",
    },
    {
      label: "Orders & Profit Tracker",
      href: "/orders",
      desc: "Log sales & real ₹ profit",
    },
    {
      label: "Weekly Adaptive Check-In",
      href: "/checkin",
      desc: "Adjust plan around exams",
    },
    {
      label: "Break-Even Calculator",
      href: "/calculator",
      desc: "Unit cost & 3-tier pricing math",
    },
    {
      label: "7-Day Habits & Challenges",
      href: "/habits",
      desc: "Daily micro-founder streaks",
    },
    {
      label: "Study-Safe Schedule",
      href: "/schedule",
      desc: "Balance school & venture hours",
    },
    {
      label: "Pitch & DM Scripts",
      href: "/pitch-scripts",
      desc: "Customer DMs & parent pitches",
    },
    {
      label: "Customer Feedback Wall",
      href: "/feedback",
      desc: "Track reviews & repeat buyers",
    },
  ],
  documents: [
    {
      label: "Document Hub",
      href: "/documents",
      desc: "Safety, certificates & stories",
    },
    {
      label: "Launch Safety Guide",
      href: "/safety",
      desc: "Under-18 rules & checklist",
    },
    {
      label: "Progress Certificate",
      href: "/certificate",
      desc: "Downloadable proof of progress",
    },
    {
      label: "Success Stories",
      href: "/stories",
      desc: "Real student founder journeys",
    },
  ],
};

// Continuous moving ticker displaying DreamFuel's platform message
export const FEATURE_TICKER: string[] = [
  "Discover your strengths with psychological & aptitude tests, build ₹0-friendly AI roadmaps, and grow through the Skill Lab and 9-tool Founder Toolkit. Track real orders, stay under-18 safe in Document Hub, and get guided every step by Fuel—your built-in AI mentor.",
];
