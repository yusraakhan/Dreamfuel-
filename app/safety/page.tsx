"use client";

import SafetyChecklist from "@/components/SafetyChecklist";

export default function SafetyPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 pb-16 text-[#2C2220]">
      <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Documents · Launch Safety
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[#590907]">
          Under-18 Launch Safety Guidelines
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E]">
          DreamFuel is built for student safety first. Review these rules before collecting payments,
          sharing contact info, or delivering orders.
        </p>
      </div>

      {/* Clear Safety Guidelines Summary */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm">
          <h2 className="font-serif text-lg font-extrabold text-[#590907]">
            What Is Safe for Students Under 18
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-[#2C2220]">
            <li>Using a parent or guardian&apos;s approved UPI/bank account for receiving payments.</li>
            <li>Taking pre-orders via Google Forms or WhatsApp Business without posting your home address.</li>
            <li>Meeting customers only at public campus spots or verified delivery handoffs with a friend or guardian.</li>
            <li>Testing ideas at ₹0 before buying bulk supplies.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm">
          <h2 className="font-serif text-lg font-extrabold text-[#590907]">
            What to Always Avoid
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-[#2C2220]">
            <li>Never share OTPs, UPI PINs, or scan unknown QR codes to &ldquo;receive&rdquo; money.</li>
            <li>Never sign legal contracts, leases, or loans without a parent or guardian.</li>
            <li>Never sell homemade food without clear allergen labels and checking basic FSSAI rules.</li>
            <li>Never skip exams or school deadlines—use Weekly Check-In to lighten your workload.</li>
          </ul>
        </div>
      </section>

      <SafetyChecklist />
    </main>
  );
}
