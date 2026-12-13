"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function CertificateContent() {
  const params = useSearchParams();
  const name = params.get("name") || "Young Founder";
  const week = params.get("week") || "1";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 sm:p-8">
      <div className="w-full max-w-3xl rounded-3xl border-8 border-indigo-900 bg-white p-8 sm:p-14 text-center shadow-xl">
        <p className="text-sm font-extrabold tracking-widest text-orange-500">DREAMFUEL</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-indigo-950">
          Certificate of Progress
        </h1>
        <p className="mt-6 text-slate-600">This certifies that</p>
        <p className="my-3 text-3xl sm:text-4xl font-extrabold text-indigo-700">{name}</p>
        <p className="text-base sm:text-lg text-slate-700">
          has successfully completed <span className="font-bold">Week {week}</span> of their entrepreneurship action roadmap.
        </p>
        <p className="mt-8 text-xs text-slate-400">Issued on {new Date().toLocaleDateString()}</p>

        <div className="mt-8 flex justify-center gap-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-orange-600"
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