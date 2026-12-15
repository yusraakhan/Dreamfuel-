import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import RoadmapView from "@/components/RoadmapView";
import type { Roadmap } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function PublicRoadmapPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return <p className="p-8 text-center text-slate-600">Public sharing is not configured.</p>;
  }

  const supabase = createClient(url, anonKey);
  const { data } = await supabase
    .from("roadmaps")
    .select("result, input, created_at")
    .eq("id", id)
    .eq("is_public", true)
    .maybeSingle();

  if (!data || !data.result) {
    return (
      <div className="mx-auto max-w-md py-20 text-center space-y-3">
        <h1 className="text-xl font-bold text-slate-900">This roadmap is private or does not exist.</h1>
        <p className="text-sm text-slate-600">Ask the creator to share an active public link.</p>
        <Link href="/" className="btn-primary inline-block">
          Explore DreamFuel
        </Link>
      </div>
    );
  }

  const founderName = data.input?.name ? `${data.input.name}'s` : "A";

  return (
    <main className="mx-auto max-w-4xl space-y-5 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Shared DreamFuel Plan</p>
          <h1 className="text-2xl font-extrabold text-slate-900">{founderName} Startup Roadmap</h1>
          <p className="text-xs text-slate-500">Read-only public view · Personal contact details hidden</p>
        </div>
        <Link href="/onboarding" className="btn-primary text-sm">
          Build your own roadmap
        </Link>
      </div>

      <RoadmapView roadmap={data.result as Roadmap} done={[]} readOnly={true} />
    </main>
  );
}