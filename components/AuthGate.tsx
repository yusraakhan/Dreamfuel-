"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const PUBLIC_PATHS = new Set(["/", "/login", "/team"]);
const LOCAL_USER_KEY = "dreamfuel_local_user";

function hasLocalUser(): boolean {
  try {
    const raw = localStorage.getItem(LOCAL_USER_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed?.email);
  } catch {
    return false;
  }
}

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  const isPublic = PUBLIC_PATHS.has(pathname) || pathname.startsWith("/r/");

  useEffect(() => {
    if (isPublic) {
      setAllowed(true);
      return;
    }

    let active = true;

    async function check() {
      if (hasLocalUser()) {
        if (active) setAllowed(true);
        return;
      }

      if (supabase) {
        const { data } = await supabase.auth.getUser();
        if (data.user) {
          if (active) setAllowed(true);
          return;
        }
      }

      if (active) {
        setAllowed(false);
        router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      }
    }

    check();
    return () => {
      active = false;
    };
  }, [isPublic, pathname, router]);

  if (!isPublic && !allowed) {
    return (
      <div className="mx-auto max-w-md py-20 text-center text-sm font-semibold text-[#590907]">
        Checking your DreamFuel session...
      </div>
    );
  }

  return <>{children}</>;
}
