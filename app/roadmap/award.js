import { awardStepXp } from "@/lib/gamification";

// when a step becomes checked (not when unchecked):
const weekDone = weekSteps.every((s) => s.done || s.id === step.id);
const result = await awardStepXp(user.id, step.id, weekDone);
if (result.awarded > 0) {
  // show a small popup, e.g. "+10 XP" and any new badges
  setToast(result);
}