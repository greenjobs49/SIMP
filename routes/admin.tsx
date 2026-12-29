import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { pill, type Role } from "@/lib/content-rules";
import { addTeamMember, getMe, listTeam, prepareAccess, removeTeamMember } from "@/lib/team.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Solar Is My Passion" },
      { name: "description", content: "Staff sign in for Solar Is My Passion." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin — Solar Is My Passion" },
      { property: "og:description", content: "Staff sign in for Solar Is My Passion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

const roleName = (r: Role) => (r === "superadmin" ? "Super Admin" : "Blog Editor");
const h2 = "mt-10 mb-3 text-2xl font-extrabold";
const row = "flex flex-wrap items-center gap-2";

function Admin() {
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null));
    void supabase.auth.getSession().then(({ data: s }) => setUserId(s.session?.user.id ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-[5%] py-8">
      {userId === undefined ? <p>Loading…</p> : userId ? <Dashboard userId={userId} /> : <SignIn />}
    </div>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const prepare = useServerFn(prepareAccess);

  async function signIn() {
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    setMessage(error ? "Wrong email or password" : "");
  }

  async function sendLink() {
    if (!email.trim()) return setMessage("Enter your email first");
    setBusy(true);
    try {
      await prepare({ data: { email } });
      await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
      setMessage("If this email has access, a link to choose a password is on its way.");
    } catch {
      setMessage("Could not reach the server.");
    }
    setBusy(false);
  }

  return (
    <>
      <h1 className="mb-6 text-4xl font-extrabold">Admin sign in</h1>
      <form
        className={row}
        onSubmit={(e) => {
          e.preventDefault();
          void signIn();
        }}
      >
        <Input type="email" aria-label="Email" placeholder="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 max-w-xs" />
        <Input type="password" aria-label="Password" placeholder="Password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 max-w-xs" />
        <button type="submit" className={pill} disabled={busy}>
          Sign in
        </button>
      </form>
      <p className="mt-4">
        First visit to the new site, or forgot your password?{" "}
        <button type="button" className="cursor-pointer font-semibold underline" disabled={busy} onClick={() => void sendLink()}>
          Email me a link to choose a password
        </button>
      </p>
      <p role="status" className="mt-2 min-h-6">
        {message}
      </p>
    </>
  );
}

function Dashboard({ userId }: { userId: string }) {
  const [message, setMessage] = useState("");
  const me = useQuery({ queryKey: ["me", userId], queryFn: useServerFn(getMe) });

  if (me.isPending) return <p>Loading…</p>;
  const role = me.data?.role ?? null;

  return (
    <>
      <h1 className="mb-4 text-4xl font-extrabold">Admin</h1>
      <p>
        {role ? `Signed in as ${me.data?.email} (${roleName(role)})` : "This account does not have access to the admin area. Ask the Super Admin to add you."}
      </p>
      <button type="button" className={`${pill} mt-3`} onClick={() => void supabase.auth.signOut()}>
        Sign out
      </button>
      <p role="status" className="mt-2 min-h-6">
        {message}
      </p>
      {role === "superadmin" && <Team myId={userId} setMessage={setMessage} />}
      {role && <ChangePassword setMessage={setMessage} />}
    </>
  );
}

function Team({ myId, setMessage }: { myId: string; setMessage: (m: string) => void }) {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("editor");
  const team = useQuery({ queryKey: ["team"], queryFn: useServerFn(listTeam) });
  const done = (res: { ok: boolean; message: string }) => {
    setMessage(res.message);
    return queryClient.invalidateQueries({ queryKey: ["team"] });
  };
  const fail = () => setMessage("Could not reach the server.");
  const addFn = useServerFn(addTeamMember);
  const removeFn = useServerFn(removeTeamMember);
  const add = useMutation({
    mutationFn: (v: { email: string; password: string; role: Role }) => addFn({ data: v }),
    onSuccess: (res) => {
      if (res.ok) {
        setEmail("");
        setPassword("");
        setRole("editor");
      }
      return done(res);
    },
    onError: fail,
  });
  const remove = useMutation({ mutationFn: (id: string) => removeFn({ data: { id } }), onSuccess: done, onError: fail });

  return (
    <section>
      <h2 className={h2}>Team</h2>
      <form
        className={row}
        onSubmit={(e) => {
          e.preventDefault();
          add.mutate({ email, password, role });
        }}
      >
        <Input type="email" aria-label="Email" placeholder="Email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 max-w-xs" />
        <Input type="password" aria-label="Temporary password" placeholder="Temporary password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 max-w-xs" />
        <Select value={role} onValueChange={(v) => setRole(v === "superadmin" ? "superadmin" : "editor")}>
          <SelectTrigger aria-label="Role" className="h-11 w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="editor">Blog Editor</SelectItem>
            <SelectItem value="superadmin">Super Admin</SelectItem>
          </SelectContent>
        </Select>
        <button type="submit" className={pill} disabled={add.isPending}>
          Add person
        </button>
      </form>
      <ul className="mt-4 list-none p-0">
        {(team.data ?? []).map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-3 border-b border-tint py-2.5">
            <span className="min-w-0 break-all">
              {u.email} ({roleName(u.role)}){u.pending && " — has not signed in to the new site yet"}
            </span>
            {u.id !== myId && (
              <button
                type="button"
                className="cursor-pointer font-semibold underline"
                disabled={remove.isPending}
                onClick={() => window.confirm(`Remove ${u.email}?`) && remove.mutate(u.id)}
              >
                Remove
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ChangePassword({ setMessage }: { setMessage: (m: string) => void }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [busy, setBusy] = useState(false);

  async function change() {
    if (next.length < 12) return setMessage("Use 12 or more characters");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: next, current_password: current });
    setBusy(false);
    if (error) return setMessage(/current/i.test(error.message) ? "Current password is wrong" : error.message);
    setCurrent("");
    setNext("");
    setMessage("Password changed");
  }

  return (
    <section>
      <h2 className={h2}>Change your password</h2>
      <form
        className={row}
        onSubmit={(e) => {
          e.preventDefault();
          void change();
        }}
      >
        <Input type="password" aria-label="Current password" placeholder="Current password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} className="h-11 max-w-xs" />
        <Input type="password" aria-label="New password" placeholder="New password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} className="h-11 max-w-xs" />
        <button type="submit" className={pill} disabled={busy}>
          Change password
        </button>
      </form>
    </section>
  );
}
