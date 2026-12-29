import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { pill } from "@/lib/content-rules";
import { subscribe } from "@/lib/newsletter.functions";

export function Subscribe() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const send = useServerFn(subscribe);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      setMessage(res.message);
      if (res.ok) setEmail("");
    },
    onError: () => setMessage("Could not subscribe. Try again."),
  });

  return (
    <section>
      <h2 className="mb-4 text-[clamp(1.6rem,4vw,2.4rem)] font-extrabold">Get solar updates by email</h2>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate({ data: { email } });
        }}
      >
        <Input
          type="email"
          aria-label="Email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 max-w-xs"
        />
        <button type="submit" className={pill} disabled={mutation.isPending}>
          Subscribe
        </button>
      </form>
      <p role="status" className="mt-2 min-h-6">
        {message}
      </p>
    </section>
  );
}
