import Link from "next/link";

const TEAM = [
  {
    name: "Khan Yusra",
    role: "Team Leader & Developer",
    email: "khanyusraakram93@gmail.com",
    focus: "AI integration, roadmap validation, system architecture, and project coordination.",
  },
  {
    name: "Shaikh Humaira",
    role: "Developer & UI/UX Designer",
    email: "shaikhhumaira110@gmail.com",
    focus: "Frontend experience, brand theme, interactive landing page, and user onboarding.",
  },
  {
    name: "Sheikh Afrin",
    role: "Developer & Market Research",
    email: "afrinsheikh0218@gmail.com",
    focus: "Curated skill-trend research, youth safety guardrails, and documentation.",
  },
];

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 pb-12">
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--sage-dark)]">
          Owners &amp; Developers
        </p>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[var(--maroon)] sm:text-4xl">
          The Team Behind Dreamfuel
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--grey-warm)] sm:text-base">
          Dreamfuel was created by students at <strong>SNDT University (Churchgate)</strong> under the guidance of{" "}
          <strong>Suraj Chopade (AICW Mentor &amp; Guide)</strong> to help learners turn creative and technical skills into
          practical, low-risk ventures.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {TEAM.map((member) => (
          <div
            key={member.email}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full border border-[var(--sage)] bg-[var(--sage-light)] px-3 py-1 text-xs font-bold text-[var(--sage-dark)]">
                {member.role}
              </span>
              <h2 className="mt-3 font-serif text-xl font-extrabold text-[var(--maroon)]">{member.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">{member.focus}</p>
            </div>

            <div className="mt-5 border-t border-[var(--border)] pt-3">
              <p className="text-xs font-semibold text-[var(--grey-warm)]">Email</p>
              <a
                href={`mailto:${member.email}`}
                className="text-xs font-bold text-[var(--maroon)] underline decoration-[var(--sage)] underline-offset-2"
              >
                {member.email}
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--sage-dark)]">Project Mentorship</p>
            <p className="mt-1 text-base font-bold text-[var(--foreground)]">
              Guided by Suraj Chopade — AICW Mentor &amp; Guide
            </p>
            <p className="text-xs text-[var(--grey-warm)]">
              SNDT University, Churchgate • AI Career for Women (AICW)
            </p>
          </div>
          <Link href="/" className="btn-primary text-sm">
            ← Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}