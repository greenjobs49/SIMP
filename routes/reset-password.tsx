import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { pill } from "@/lib/content-rules";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a password — Solar Is My Passion" },
      { name: "description", content: "Choose a new password for your Solar Is My Passion staff account." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Choose a password — Solar Is My Passion" },
      { property: "og:description", content: "Choose a new password for your staff account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [ready, setReady] = useState<boolean | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setReady(Boolean(session)));
    void supabase.auth.getSession().then(({ data: s }) => setReady(Boolean(s.session)));
    return () => data.subscription.unsubscribe();
  }, []);

  async function save() {
    if (password.length < 12) return setMessage("Use 12 or more characters");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setMessage(error.message);
    await navigate({ to: "/admin" });
  }

  return (
    <div className="mx-auto max-w-5xl px-[5%] py-8">
      <h1 className="mb-6 text-4xl font-extrabold">Choose a password</h1>
      {ready === undefined ? (
        <p>Loading…</p>
      ) : !ready ? (
        <p>This link has expired or was already used. Ask for a new one from the admin sign-in page.</p>
      ) : (
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <Input type="password" aria-label="New password" placeholder="New password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 max-w-xs" />
          <button type="submit" className={pill} disabled={busy}>
            Save password
          </button>
        </form>
      )}
      <p role="status" className="mt-2 min-h-6">
        {message}
      </p>
    </div>
  );
}
