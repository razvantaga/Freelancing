"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { toast } from "sonner";

const formatDate = (timestamp) => {
  if (!timestamp) return "-";

  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("ro-RO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

export default function ManageSessionsModal({ onClose }) {
  const [lastSignIn, setLastSignIn] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data, error } = await supabase.auth.getUser();

      if (!mounted) return;

      if (error || !data?.user) {
        console.error("Manage sessions: error fetching user:", error);
        setLoadError("Nu s-au putut încărca datele sesiunii.");
        return;
      }

      setLastSignIn(data.user.last_sign_in_at);
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Supabase cannot list sessions from the client, but it can revoke every session except this one
  const handleSignOutOthers = async () => {
    setIsSigningOut(true);

    const { error } = await supabase.auth.signOut({ scope: "others" });

    setIsSigningOut(false);

    if (error) {
      console.error("Sign out other sessions error:", error);
      toast.error("Nu s-au putut deconecta celelalte sesiuni.");
      return;
    }

    toast.success("Celelalte sesiuni au fost deconectate.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold text-slate-800">
          Active Sessions
        </h2>

        <div className="rounded-lg border border-slate-200 p-4">
          <p className="font-medium text-slate-800">This device</p>
          <p className="text-sm text-slate-500">
            {loadError || `Last sign in: ${formatDate(lastSignIn)}`}
          </p>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Sign out from every other browser and device where your account is
          currently logged in. This device stays signed in.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-200 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-300"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleSignOutOthers}
            disabled={isSigningOut}
            className="rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600 disabled:cursor-wait disabled:opacity-60"
          >
            Sign out other sessions
          </button>
        </div>
      </div>
    </div>
  );
}
