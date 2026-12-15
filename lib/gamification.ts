import { supabase } from "./supabase";

export const XP_PER_STEP = 10;
export const WEEK_BONUS = 50;
export const levelFromXp = (xp: number) => Math.floor(xp / 100) + 1;

export const BADGES: Record<string, { name: string; icon: string }> = {
  first_step: { name: "First Step", icon: "🚀" },
  five_steps: { name: "On a Roll", icon: "🔥" },
  streak_3:   { name: "3-Day Streak", icon: "⚡" },
  streak_7:   { name: "Weekly Warrior", icon: "🏆" },
  week_done:  { name: "Week Complete", icon: "🎯" },
};

const today = () => new Date().toISOString().slice(0, 10);

export async function awardStepXp(userId: string, stepId: string, weekCompleted = false) {
  if (!supabase || !userId) return { awarded: 0, newBadges: [] as string[] };

  const points = XP_PER_STEP + (weekCompleted ? WEEK_BONUS : 0);
  const { error: evErr } = await supabase
    .from("xp_events")
    .insert({ user_id: userId, step_id: String(stepId), points });

  // Stop double-awarding if this step already granted XP
  if (evErr) return { awarded: 0, newBadges: [] as string[] };

  let { data: prog } = await supabase
    .from("user_progress")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (!prog) prog = { user_id: userId, xp: 0, streak: 0, last_active: null };

  const t = today();
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let streak = prog.streak || 0;
  if (prog.last_active === t) {
    // Already active today; keep current streak
  } else if (prog.last_active === yesterday) {
    streak += 1;
  } else {
    streak = 1;
  }

  const xp = (prog.xp || 0) + points;
  await supabase.from("user_progress").upsert({
    user_id: userId,
    xp,
    streak,
    last_active: t,
  });

  const { count } = await supabase
    .from("xp_events")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  const earned: string[] = [];
  if ((count ?? 0) >= 1) earned.push("first_step");
  if ((count ?? 0) >= 5) earned.push("five_steps");
  if (streak >= 3) earned.push("streak_3");
  if (streak >= 7) earned.push("streak_7");
  if (weekCompleted) earned.push("week_done");

  const { data: have } = await supabase
    .from("user_badges")
    .select("badge_key")
    .eq("user_id", userId);

  const haveKeys = (have || []).map((b: any) => b.badge_key);
  const newBadges = earned.filter((k) => !haveKeys.includes(k));
  if (newBadges.length > 0) {
    await supabase
      .from("user_badges")
      .insert(newBadges.map((badge_key) => ({ user_id: userId, badge_key })));
  }

  return { awarded: points, xp, streak, newBadges };
}