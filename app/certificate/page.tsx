"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function CertificateContent() {
  const params = useSearchParams();
  const name = params.get("name") || "Young Founder";
  const week = params.get("week") || "1";

  return (
    <main className="flex min-h-screen items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-3xl rounded-3xl border-8 border-[var(--maroon)] bg-[var(--surface)] p-8 text-center shadow-xl sm:p-14">
        <p className="text-sm font-extrabold tracking-widest text-[var(--sage-dark)]">DREAMFUEL</p>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[var(--maroon)] sm:text-4xl">
          Certificate of Progress
        </h1>
        <p className="mt-6 text-[var(--grey-warm)]">This certifies that</p>
        <p className="my-3 font-serif text-3xl font-extrabold text-[var(--maroon)] sm:text-4xl">{name}</p>
        <p className="text-base text-[var(--foreground)] sm:text-lg">
          has successfully completed <span className="font-bold">Week {week}</span> of their entrepreneurship action roadmap.
        </p>
        <p className="mt-8 text-xs text-[var(--grey-warm)]">Issued on {new Date().toLocaleDateString()}</p>

        <div className="mt-8 flex justify-center gap-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-primary px-5 py-2.5 text-sm"
          >
            Download / Save as PDF
          </button>
        </div>
      </div>
    </main>
  );
}

export default function CertificatePage() {
  return (
    <Suspense fallback={<p className="p-8 text-center">Loading certificate...</p>}>
      <CertificateContent />
    </Suspense>
  );
}