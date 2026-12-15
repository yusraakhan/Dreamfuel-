import FocusTimers from "@/components/FocusTimers";

export default function TimersPage() {
  return (
    <div className="space-y-6 pb-12">
      <section className="mx-auto max-w-2xl rounded-3xl bg-[var(--maroon)] px-6 py-8 text-center text-[var(--surface)] shadow-sm">
        <span className="inline-block rounded-full border border-[#E8D2B5]/40 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
          Regain Focus
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold sm:text-4xl">
          Focus Timers
        </h1>
        <p className="mt-2 text-sm text-[#E8D2B5]">
          Pick your favorite technique.
        </p>
        <p className="mt-1 text-xs font-semibold text-[#E8D2B5]/90">
          Stay on this tab during Focus—switching tabs resets your streak.
        </p>
      </section>

      <FocusTimers />
    </div>
  );
}
