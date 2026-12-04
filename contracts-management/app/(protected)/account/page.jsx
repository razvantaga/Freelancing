"use server";
import Activity from "@/components/account/Activity";
import Danger from "@/components/account/Danger";
import Notifications from "@/components/account/Notifications";
import Permissions from "@/components/account/Permissions";
import Profile from "@/components/account/Profile";
import Security from "@/components/account/Security";
import { createClient } from "@/lib/supabase/server";

const accountSections = [
  { id: "profile", label: "Profile" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
  { id: "permissions", label: "Role & Permissions" },
  { id: "activity", label: "Recent Activity" },
  { id: "danger", label: "Danger zone" },
];

export default async function Account() {
  const supabase = await createClient();
  const { data: userData, error } = await supabase.auth.getUser();
  const user = userData?.user;

  if (!user) {
    console.error("No logged-in user found.");
    return <div>Please sign in.</div>;
  }
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const { data: preferences, error: preferencesError } = await supabase
    .from("notification_preferences")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  console.log({
    error,
    profileError,
    preferencesError,
    userId: user.id,
    profile,
    preferences,
  });

  if (error || profileError || preferencesError) {
    console.error("Error fetching user data:", {
      error,
      profileError,
      preferencesError,
    });

    return <div>Error loading account information.</div>;
  }

  return (
    <main className="min-h-screen bg-slate-100 pt-12 pb-24">
      <div className="mx-auto w-full max-w-7xl px-4">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
            Settings
          </p>
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            My Account
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-600">
            Manage your profile, security, and notification preferences.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[240px_1fr]">
          <nav
            aria-label="Account sections"
            className="rounded-2xl bg-white p-3 lg:sticky lg:top-40"
          >
            <ul className="flex gap-1 overflow-x-auto lg:flex-col">
              {accountSections.map((section) => (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                      section.id === "danger"
                        ? "text-red-600 hover:bg-red-50"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            {/* Profile */}
            <div id="profile" className="scroll-mt-40">
              <Profile profile={profile} />
            </div>

            {/* Security */}
            <div id="security" className="scroll-mt-40">
              <Security />
            </div>

            {/* Notifications */}
            <div id="notifications" className="scroll-mt-40">
              <Notifications preferences={preferences} />
            </div>

            {/* Role & Permissions */}
            <div id="permissions" className="scroll-mt-40">
              <Permissions role={profile.role} />
            </div>

            {/* Recent Activity */}
            <div id="activity" className="scroll-mt-40">
              <Activity />
            </div>

            {/* Danger Zone */}
            <div id="danger" className="scroll-mt-40">
              <Danger />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
