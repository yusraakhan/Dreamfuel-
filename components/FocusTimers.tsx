"use client";

import { useEffect, useState } from "react";

type Technique = "pomodoro" | "rule5217" | "flowtime";
type Phase = "focus" | "shortBreak" | "longBreak";

const TECHNIQUE_INFO: Record<
  Technique,
  {
    name: string;
    badge: string;
    shortDesc: string;
    howItWorks: string;
    benefits: string[];
  }
> = {
  pomodoro: {
    name: "Pomodoro Technique",
    badge: "25 / 5 / 15m",
    shortDesc:
      "Work in focused 25-minute sprints followed by 5-minute breaks, with a 15-minute long break after every 4 cycles.",
    howItWorks: "25m Focus → 5m Break (×4) → 15m Long Break",
    benefits: [
      "Makes big or intimidating tasks feel easy to start.",
      "Reduces mental fatigue with frequent, predictable rest.",
      "Trains your brain to resist distractions for short bursts.",
    ],
  },
  rule5217: {
    name: "52 / 17 Rule",
    badge: "52 / 17m",
    shortDesc:
      "Commit to 52 minutes of uninterrupted deep work, then step away completely for a 17-minute screen-free recharge.",
    howItWorks: "52m Deep Focus → 17m Full Recharge",
    benefits: [
      "Gives you enough runway for complex studying, coding, or planning.",
      "Longer 17-minute breaks genuinely restore energy and prevent burnout.",
      "Balances high-output sprints with sustainable daily pacing.",
    ],
  },
  flowtime: {
    name: "Flowtime Technique",
    badge: "Count-up + 20%",
    shortDesc:
      "Start a count-up timer without a rigid deadline; stop when your focus naturally dips and earn a break equal to 20% of your focus time.",
    howItWorks: "Count-Up Focus → Earn 20% Break Time",
    benefits: [
      "Never interrupts you mid-idea when you are in deep flow.",
      "Adapts naturally to your energy level and task difficulty.",
      "Still enforces proportional rest so you don't overwork.",
    ],
  },
};

const STORAGE_KEY = "dreamfuel_timers_stats_v1";

type TimerStats = {
  streak: number;
  sessionsCompleted: number;
  brokenCount: number;
  pomodoroCycle: number;
};

export default function FocusTimers() {
  const [technique, setTechnique] = useState<Technique>("pomodoro");
  const [phase, setPhase] = useState<Phase>("focus");
  const [seconds, setSeconds] = useState<number>(25 * 60);
  const [running, setRunning] = useState(false);
  const [tabWarning, setTabWarning] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [stats, setStats] = useState<TimerStats>({
    streak: 0,
    sessionsCompleted: 0,
    brokenCount: 0,
    pomodoroCycle: 0,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setStats(JSON.parse(raw));
    } catch {}
  }, []);

  function updateStats(updater: (prev: TimerStats) => TimerStats) {
    setStats((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function getInitialSeconds(tech: Technique, ph: Phase): number {
    if (tech === "flowtime") return ph === "focus" ? 0 : 5 * 60;
    if (tech === "rule5217") return ph === "focus" ? 52 * 60 : 17 * 60;
    if (ph === "shortBreak") return 5 * 60;
    if (ph === "longBreak") return 15 * 60;
    return 25 * 60;
  }

  function selectTechnique(nextTech: Technique) {
    if (running) return;
    setTechnique(nextTech);
    setPhase("focus");
    setSeconds(getInitialSeconds(nextTech, "focus"));
    setTabWarning("");
    setStatusMsg("");
  }

  // Timer tick
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        // Flowtime Focus counts UP
        if (technique === "flowtime" && phase === "focus") {
          return prev + 1;
        }

        // Countdown finished
        if (prev <= 1) {
          clearInterval(interval);
          setRunning(false);

          if (phase === "focus") {
            if (technique === "pomodoro") {
              const nextCycle = (stats.pomodoroCycle + 1) % 4;
              const nextPhase: Phase =
                nextCycle === 0 ? "longBreak" : "shortBreak";
              updateStats((s) => ({
                ...s,
                streak: s.streak + 1,
                sessionsCompleted: s.sessionsCompleted + 1,
                pomodoroCycle: (s.pomodoroCycle + 1) % 4,
              }));
              setPhase(nextPhase);
              setStatusMsg(
                nextPhase === "longBreak"
                  ? "4 Pomodoros complete! Enjoy your 15-minute Long Break."
                  : "Focus complete! +1 streak. Take a 5-minute Short Break."
              );
              return getInitialSeconds("pomodoro", nextPhase);
            }

            // 52/17 Focus complete
            updateStats((s) => ({
              ...s,
              streak: s.streak + 1,
              sessionsCompleted: s.sessionsCompleted + 1,
            }));
            setPhase("shortBreak");
            setStatusMsg(
              "52 minutes done! +1 streak. Step away for 17 minutes."
            );
            return getInitialSeconds("rule5217", "shortBreak");
          } else {
            // Any break finished -> back to Focus
            setPhase("focus");
            setStatusMsg("Break over! Ready for your next focus session.");
            return getInitialSeconds(technique, "focus");
          }
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running, technique, phase, stats.pomodoroCycle]);

  // Tab-switch streak guard (active ONLY during Focus)
  useEffect(() => {
    if (!running || phase !== "focus") return;

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        setRunning(false);
        setSeconds(getInitialSeconds(technique, "focus"));
        setStatusMsg("");
        setTabWarning(
          "You switched tabs during Focus! Your streak broke and the timer reset."
        );
        updateStats((s) => ({
          ...s,
          streak: 0,
          brokenCount: s.brokenCount + 1,
        }));
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [running, phase, technique]);

  function finishFlowtimeFocus() {
    setRunning(false);
    const earnedBreakSecs = Math.max(60, Math.round(seconds * 0.2));
    const earnedMins = Math.max(1, Math.round(earnedBreakSecs / 60));
    updateStats((s) => ({
      ...s,
      streak: s.streak + 1,
      sessionsCompleted: s.sessionsCompleted + 1,
    }));
    setPhase("shortBreak");
    setSeconds(earnedBreakSecs);
    setStatusMsg(
      `Flowtime complete! +1 streak. You earned a ${earnedMins}-minute break.`
    );
  }

  function resetTimer() {
    setRunning(false);
    setTabWarning("");
    setStatusMsg("");
    setSeconds(getInitialSeconds(technique, phase));
  }

  const minsDisplay = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secsDisplay = String(seconds % 60).padStart(2, "0");

  const totalForBar =
    technique === "flowtime" && phase === "focus"
      ? 60 * 60
      : Math.max(1, getInitialSeconds(technique, phase));
  const progressPct =
    technique === "flowtime" && phase === "focus"
      ? Math.min(100, Math.round((seconds / totalForBar) * 100))
      : Math.round(((totalForBar - seconds) / totalForBar) * 100);

  const currentInfo = TECHNIQUE_INFO[technique];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card !p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--grey-warm)]">
            Focus Streak
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[var(--maroon)]">
            🔥 {stats.streak}
          </p>
        </div>
        <div className="card !p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--grey-warm)]">
            Completed
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[var(--sage-dark)]">
            ✓ {stats.sessionsCompleted}
          </p>
        </div>
        <div className="card !p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--grey-warm)]">
            Tab Breaks
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[var(--foreground)]">
            {stats.brokenCount}
          </p>
        </div>
      </div>

      {/* Technique Picker */}
      <div className="grid gap-3 sm:grid-cols-3">
        {(["pomodoro", "rule5217", "flowtime"] as Technique[]).map((t) => {
          const info = TECHNIQUE_INFO[t];
          const active = technique === t;
          return (
            <button
              key={t}
              type="button"
              disabled={running}
              onClick={() => selectTechnique(t)}
              className={`rounded-2xl border p-4 text-left transition disabled:opacity-60 ${
                active
                  ? "border-[var(--maroon)] bg-[var(--maroon)] text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--maroon)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif text-base font-extrabold">
                  {info.name.replace(" Technique", "")}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[var(--sage-light)] text-[var(--sage-dark)]"
                  }`}
                >
                  {info.badge}
                </span>
              </div>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  active ? "text-[#E8D2B5]" : "text-[var(--grey-warm)]"
                }`}
              >
                {info.howItWorks}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Timer Card */}
      <div className="card space-y-6 text-center">
        <div className="flex items-center justify-center gap-2.5">
          <img
            src="/fuel.png"
            alt="Fuel Timer Coach"
            className={`h-12 w-12 rounded-full border-2 border-[var(--maroon)] bg-white object-cover ${
              running ? "animate-pulse" : ""
            }`}
          />
          <div className="text-left">
            <h2 className="font-serif text-xl font-extrabold text-[var(--maroon)]">
              {currentInfo.name} —{" "}
              {phase === "focus"
                ? "Focus"
                : phase === "longBreak"
                  ? "Long Break"
                  : "Break"}
            </h2>
            <p className="text-xs font-semibold text-[var(--grey-warm)]">
              {phase === "focus"
                ? "Stay on this tab—switching tabs breaks your streak."
                : "Recharge! Switching tabs is safe during breaks."}
            </p>
          </div>
        </div>

        {/* Clock */}
        <div className="py-2">
          <p className="font-mono text-6xl font-extrabold tracking-tight text-[var(--maroon)] sm:text-7xl">
            {minsDisplay}:{secsDisplay}
          </p>
          <div className="mx-auto mt-4 h-2.5 max-w-md overflow-hidden rounded-full bg-[var(--sage-light)]">
            <div
              className="h-full bg-[var(--maroon)] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {technique === "pomodoro" && (
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-[var(--grey-warm)]">
              <span>Cycle to Long Break:</span>
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`h-2.5 w-2.5 rounded-full ${
                    dot < stats.pomodoroCycle
                      ? "bg-[var(--maroon)]"
                      : "bg-[var(--border)]"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Alerts */}
        {tabWarning && (
          <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm font-bold text-rose-900">
            ⚠️ {tabWarning}
          </div>
        )}
        {statusMsg && (
          <div className="rounded-xl border border-[var(--sage)] bg-[var(--sage-light)] p-3 text-sm font-bold text-[var(--sage-dark)]">
            🎉 {statusMsg}
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-3">
          {!running ? (
            <button
              type="button"
              onClick={() => {
                setTabWarning("");
                setStatusMsg("");
                setRunning(true);
              }}
              className="btn-primary"
            >
              {phase === "focus" ? "Start Focus" : "Start Break"}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRunning(false)}
              className="btn-secondary"
            >
              Pause
            </button>
          )}

          {technique === "flowtime" && phase === "focus" && seconds >= 60 && (
            <button
              type="button"
              onClick={finishFlowtimeFocus}
              className="btn-primary"
            >
              Finish Focus &amp; Take Break
            </button>
          )}

          <button type="button" onClick={resetTimer} className="btn-secondary">
            Reset
          </button>
        </div>
      </div>

      {/* Selected Technique Description & Benefits */}
      <div className="card space-y-3 text-left">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-extrabold text-[var(--maroon)]">
            About {currentInfo.name}
          </h3>
          <span className="rounded-full bg-[var(--sage-light)] px-3 py-1 text-xs font-bold text-[var(--sage-dark)]">
            {currentInfo.badge}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--foreground)]">
          {currentInfo.shortDesc}
        </p>
        <div className="pt-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--grey-warm)]">
            Key Benefits
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[var(--foreground)]">
            {currentInfo.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2">
                <span className="mt-0.5 text-[var(--sage-dark)]">✓</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
