// The 5-level learning ladder from the DreamFuel project plan.
// Level is computed from progress %, so no database change is needed.
export const LEVELS = [
  { level: 1, name: "Discover", min: 0, tip: "Pick one idea and talk to 5 real people about it." },
  { level: 2, name: "Validate", min: 20, tip: "Get 3 people to say they would pay. Use a Google Form or WhatsApp catalogue." },
  { level: 3, name: "Launch", min: 40, tip: "Set a price and get your first paying customer." },
  { level: 4, name: "Operate", min: 60, tip: "Track cost, price and profit in a sheet. Collect feedback." },
  { level: 5, name: "Grow", min: 80, tip: "Ask for referrals, repeat orders and think about a helper or partner." },
] as const;

export function levelFor(percent: number) {
  let current: (typeof LEVELS)[number] = LEVELS[0];
  for (const l of LEVELS) if (percent >= l.min) current = l;
  return current;
}
