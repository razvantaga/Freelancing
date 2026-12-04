"use client";

import LeftSide from "@/components/Auth/LeftSide";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { toast } from "sonner";

const benefits = [
  "Centralized contract management",
  "Document tracking and approvals",
  "Role based access control",
];

const inputClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200";

const buttonClassName =
  "w-full rounded-full bg-slate-900 py-3.5 text-sm font-bold text-white transition hover:bg-slate-700 disabled:cursor-wait disabled:opacity-60";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // "request" -> ask for email, "sent" -> email sent,
  // "checking" -> validating recovery link, "update" -> set new password, "invalid" -> bad link
  const [step, setStep] = useState(
    searchParams.get("mode") === "update" ? "checking" : "request",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (step !== "checking") return;

    let mounted = true;

    // The browser client exchanges the recovery code from the URL during initialization
    (async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Recovery session error:", error);
      }

      setStep(data?.session ? "update" : "invalid");
    })();

    return () => {
      mounted = false;
    };
  }, [step]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();

    const val = email.trim();

    if (!val) {
      setErrors({ email: "Email-ul este obligatoriu." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setErrors({ email: "Introduceți o adresă de email validă." });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const { error } = await supabase.auth.resetPasswordForEmail(val, {
      redirectTo: `${window.location.origin}/reset-password?mode=update`,
    });

    setIsSubmitting(false);

    if (error) {
      console.error("Reset password request error:", error);
      setErrors({
        form: error.message || "Nu s-a putut trimite emailul de resetare.",
      });
      return;
    }

    setStep("sent");
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!password) {
      newErrors.password = "Parola este obligatorie.";
    } else if (password.length < 8) {
      newErrors.password = "Parola trebuie să aibă cel puțin 8 caractere.";
    }

    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Parolele nu coincid.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);

    const { error } = await supabase.auth.updateUser({ password });

    setIsSubmitting(false);

    if (error) {
      console.error("Update password error:", error);
      setErrors({
        form: error.message || "Nu s-a putut actualiza parola.",
      });
      return;
    }

    toast.success("Parola a fost actualizată!");
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md">
      {step === "request" && (
        <>
          <h2 className="text-4xl font-bold text-slate-900">
            Forgot password?
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter your email and we will send you a link to reset your
            password.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleRequestSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@company.com"
                className={inputClassName}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {errors.form && (
              <p className="text-sm text-red-600">{errors.form}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={buttonClassName}
            >
              Send reset link
            </button>
          </form>
        </>
      )}

      {step === "sent" && (
        <>
          <h2 className="text-4xl font-bold text-slate-900">
            Check your email
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            If an account exists for {email.trim()}, you will receive a link to
            reset your password.
          </p>
        </>
      )}

      {step === "checking" && (
        <p className="text-sm text-slate-500">Verifying reset link...</p>
      )}

      {step === "invalid" && (
        <>
          <h2 className="text-4xl font-bold text-slate-900">
            Link expired
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            This reset link is invalid or has expired. Request a new one.
          </p>

          <button
            type="button"
            className={`mt-8 ${buttonClassName}`}
            onClick={() => {
              setErrors({});
              setStep("request");
            }}
          >
            Request new link
          </button>
        </>
      )}

      {step === "update" && (
        <>
          <h2 className="text-4xl font-bold text-slate-900">
            Set a new password
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Choose a password with at least 8 characters.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleUpdateSubmit}>
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                New password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                className={inputClassName}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Confirm password
              </label>

              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                className={inputClassName}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {errors.form && (
              <p className="text-sm text-red-600">{errors.form}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={buttonClassName}
            >
              Update password
            </button>
          </form>
        </>
      )}

      <p className="mt-6 text-center text-sm text-slate-500">
        Remembered your password?
        <a
          href="/login"
          className="ml-1 font-medium text-slate-900 hover:underline"
        >
          Log in
        </a>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-slate-100">
      <LeftSide
        benefits={benefits}
        title="Every contract, exactly where it should be."
        subtitle="Track renewals, manage documents and keep your team aligned. Everything you need for professional contract management."
      />

      <section className="flex items-center justify-center p-6 sm:p-10">
        <Suspense fallback={null}>
          <ResetPasswordForm />
        </Suspense>
      </section>
    </main>
  );
}
