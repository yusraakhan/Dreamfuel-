

import Link from "next/link";

const features = [
  {
    title: "Ideas built around you",
    text: "Tell us what you are good at. Get business ideas that match your skills, age and free time.",
  },
  {
    title: "Money and time, planned",
    text: "A starter budget with free alternatives and a weekly schedule that protects your studies.",
  },
  {
    title: "Find your first customers",
    text: "Who to target, where to find them, and what to post. No guessing.",
  },
  {
    title: "Trends and scope",
    text: "See where your skill area is growing, what the risks are, and where the openings are.",
  },
  {
    title: "Week-by-week roadmap",
    text: "A clear action plan from validating your idea to making your first sale. Tick steps as you go.",
  },
  {
    title: "Safe for young founders",
    text: "Guidance on parents, legal basics and staying safe online, built into every roadmap.",
  },
];

const steps = [
  { n: "1", t: "Share your skills", d: "A 2-minute form: skills, budget, hours per week, goal." },
  { n: "2", t: "Get your roadmap", d: "AI builds a personal plan in under a minute." },
  { n: "3", t: "Take action", d: "Follow the steps, track progress, and work towards your first sale." },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="py-14 text-center">
        <p className="mb-4 inline-block rounded-full bg-[#F1ECF6] px-4 py-2 text-sm font-semibold text-[#641E35]">
          For teens and young adults
        </p>

        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          Turn your hobby into a{" "}
          <span className="text-[#641E35]">business</span> and become independent.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-[#716A75]">
          Get a free personalised roadmap covering ideas, budget, time management,
          marketing, target audience and market trends, based on your own skills.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/onboarding" className="btn-primary text-lg">
            Start your journey →
          </Link>

          <Link href="/dashboard" className="btn-secondary text-lg">
            My roadmaps
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-7 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#641E35]">
            What Dreamfuel offers
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Everything in one roadmap
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, index) => (
            <div key={f.title} className="card transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1ECF6] font-bold text-[#641E35]">
                0{index + 1}
              </div>
              <h3 className="mb-2 font-bold">{f.title}</h3>
              <p className="text-sm leading-6 text-[#716A75]">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-7 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#641E35]">
            Your journey
          </p>
          <h2 className="mt-2 text-3xl font-bold">How it works</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="card text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#641E35] font-bold text-white">
                {s.n}
              </div>
              <h3 className="font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-6 text-[#716A75]">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-[#641E35] px-6 py-12 text-center text-white sm:px-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#DCD2EA]">
          Your idea starts here
        </p>
        <h2 className="mt-3 text-3xl font-bold">
          Ready to build something of your own?
        </h2>
        <p className="mt-3 text-[#F1ECF6]">
          Start with your skills. Build at your own pace.
        </p>

        <Link
          href="/onboarding"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#DCD2EA] px-6 py-3 font-bold text-[#4D172A] shadow-md transition hover:bg-[#CBBBDD] hover:shadow-lg"
        >
          Create my roadmap →
        </Link>
      </section>
    </div>
  );
}
