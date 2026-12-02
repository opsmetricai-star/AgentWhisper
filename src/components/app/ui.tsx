"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import type { State } from "@/lib/actions";

export function Submit({ children, className = "btn-blue", name, value }: { children: React.ReactNode; className?: string; name?: string; value?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending} name={name} value={value}>{pending && <Loader2 size={15} className="animate-spin" />}{children}</button>;
}

export function ActionForm({ action, children, className = "space-y-3" }: { action: (s: State, f: FormData) => Promise<State>; children: React.ReactNode; className?: string }) {
  const [state, run] = useActionState(action, {});
  return (
    <form action={run} className={className}>
      {children}
      {state.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-[13px] text-red-700">{state.error}</p>}
      {state.ok && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-[13px] text-emerald-800">{state.ok}</p>}
      {state.secret && <code className="block break-all rounded-lg bg-ink p-3 text-[13px] text-white">{state.secret}</code>}
    </form>
  );
}
