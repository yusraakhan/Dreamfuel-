import Link from "next/link";

const BUILD_OPTIONS = [
  {
    icon: "🗺️",
    title: "Example Roadmaps",
    desc: "Browse real hobby-to-business roadmaps across Art, Photography, Sports, and more before building yours.",
    href: "/roadmaps",
    cta: "View Example Roadmaps →",
  },
  {
    icon: "🚀",
    title: "AI Roadmap Builder",
    desc: "Answer a few quick questions to generate a custom 8-week business plan starting at ₹0.",
    href: "/onboarding",
    cta: "Build Custom Roadmap →",
  },
];

export default function BuildPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-10 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Build Studio
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          Build Your Custom Business Roadmap
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          Explore sample hobby-to-business roadmaps or generate your own personalized 8-week plan starting at ₹0.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {BUILD_OPTIONS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm transition hover:border-[#590907] hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8D2B5]/65 text-xl">
                {item.icon}
              </span>
              <h2 className="mt-4 font-serif text-xl font-extrabold text-[#590907]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
                {item.desc}
              </p>
            </div>
            <span className="mt-5 text-xs font-extrabold text-[#590907] group-hover:underline">
              {item.cta}
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
