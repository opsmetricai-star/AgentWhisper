/* Original CSS/SVG artwork used wherever the layout calls for imagery or product screenshots. */
export type Kind = "chat" | "workflow" | "assist" | "analytics" | "scorecard" | "knowledge";

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-xl bg-white/95 p-3 text-[11px] leading-snug text-ink shadow-lg ${className}`}>{children}</div>
);

export function MockUI({ kind, compact = false }: { kind: Kind; compact?: boolean }) {
  const cls = `flex h-full w-full flex-col justify-center gap-2.5 ${compact ? "" : "mx-auto max-w-[440px]"}`;
  if (kind === "chat")
    return (
      <div className={cls} aria-hidden>
        <Card className="mr-10">Hi Jordan, how can I help with your home network today?</Card>
        <div className="ml-14 rounded-xl bg-brand p-3 text-[11px] text-white shadow-lg">The router keeps dropping every evening.</div>
        <Card className="mr-6">I can see two restarts last night. I can run a line test now or book a technician for Thursday.</Card>
        {!compact && <div className="flex gap-2"><Card>Run line test</Card><Card>Book Thursday</Card></div>}
      </div>
    );
  if (kind === "workflow")
    return (
      <div className={cls} aria-hidden>
        <Card><b>Refund request 1042</b><div className="mt-2 h-1.5 rounded bg-mist"><div className="h-full w-3/4 rounded bg-brand" /></div></Card>
        {["Verify purchase", "Check policy window", "Await supervisor approval"].map((s, i) => (
          <Card key={s} className="flex items-center gap-2"><span className={`size-2.5 rounded-full ${i < 2 ? "bg-emerald-500" : "bg-amber-400"}`} />{s}</Card>
        ))}
      </div>
    );
  if (kind === "assist")
    return (
      <div className={cls} aria-hidden>
        <div className="rounded-xl border border-amber-400 bg-amber-50 p-3 text-[11px] text-ink shadow-lg"><b>Qualify the need</b><br />Ask about current usage before recommending a plan.</div>
        <Card><b>Live transcript</b><p className="mt-1.5">“I want to lower my monthly bill. Is there a cheaper plan?”</p></Card>
        <Card><b>Checklist</b><p className="mt-1.5">○ Confirm usage<br />○ Offer lower tier<br />○ Confirm price terms</p></Card>
      </div>
    );
  if (kind === "scorecard")
    return (
      <div className={cls} aria-hidden>
        <Card><b>Quality scorecard</b>{[["Greeting", 92], ["Discovery", 74], ["Compliance", 100], ["Resolution", 81]].map(([n, v]) => (
          <div key={n} className="mt-2"><div className="flex justify-between"><span>{n}</span><span>{v}</span></div><div className="mt-1 h-1.5 rounded bg-mist"><div className="h-full rounded bg-iris" style={{ width: `${v}%` }} /></div></div>
        ))}</Card>
      </div>
    );
  if (kind === "knowledge")
    return (
      <div className={cls} aria-hidden>
        <Card>What is the change fee within 24 hours of departure?</Card>
        <Card className="border-l-4 border-brand"><b>Answer</b><p className="mt-1">No fee within 24 hours of booking. After that the fare difference applies.</p><p className="mt-1.5 text-[#888]">Source: Fare policy §3.2</p></Card>
      </div>
    );
  return (
    <div className={cls} aria-hidden>
      <Card><div className="flex justify-between"><b>Resolution rate</b><span className="text-emerald-600">trending up</span></div>
        <div className="mt-3 flex h-16 items-end gap-1">{[30, 42, 38, 55, 49, 63, 58, 72, 70, 84, 80, 92].map((h, i) => <div key={i} className="flex-1 rounded-t bg-brand/80" style={{ height: `${h}%` }} />)}</div>
      </Card>
      <div className="flex gap-2"><Card className="flex-1">Top driver<br /><b>Billing confusion</b></Card><Card className="flex-1">Next action<br /><b>Rewrite policy</b></Card></div>
    </div>
  );
}

const palettes = [
  ["#2b3447", "#8a93a8"], ["#3a2f2a", "#b08a6a"], ["#17263a", "#5e86ad"], ["#23302a", "#7fa08d"], ["#33273c", "#a589b5"],
  ["#1f2937", "#9ca3af"], ["#3b2d1f", "#c2a477"], ["#14213d", "#7d8fc4"], ["#2d2d34", "#a8a8b3"],
];

/** Moody abstract still-life used in place of photography. */
export function Scene({ i = 0, icon, className = "" }: { i?: number; icon?: React.ReactNode; className?: string }) {
  const [a, b] = palettes[i % palettes.length];
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`} style={{ background: `linear-gradient(145deg, ${b} 0%, ${a} 55%, #0d0f14 100%)` }} aria-hidden>
      <div className="absolute -right-10 -top-16 size-72 rounded-full opacity-40 blur-2xl" style={{ background: b }} />
      <div className="absolute bottom-0 left-0 h-1/3 w-full bg-black/30" />
      <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 7 }, (_, n) => <circle key={n} cx={280 - i * 11} cy={150} r={30 + n * 28} fill="none" stroke="white" strokeWidth="1" />)}
      </svg>
      {icon && <div className="absolute inset-0 grid place-items-center text-white/80">{icon}</div>}
    </div>
  );
}

export function Orb({ variant }: { variant: 0 | 1 | 2 }) {
  const bg = "linear-gradient(160deg,#1c2257,#4f5a8f)";
  return (
    <div className="relative h-[162px] overflow-hidden rounded-xl" style={{ background: bg }} aria-hidden>
      {variant === 0 && <div className="absolute inset-0" style={{ background: "repeating-radial-gradient(circle at 30% 85%, rgba(200,150,235,.55) 0 8px, transparent 18px 34px)", filter: "blur(3px)" }} />}
      {variant === 1 && [0, 1, 2, 3].map((n) => <div key={n} className="absolute left-1/2 size-28 rounded-2xl" style={{ top: 70 - n * 26, transform: "translateX(-50%) scaleY(.55) rotate(45deg)", background: n === 0 ? "linear-gradient(135deg,#d9fff6,#b57bee)" : `rgba(160,190,255,${0.32 - n * 0.07})` }} />)}
      {variant === 2 && <div className="flex h-full items-center justify-center gap-4">{["#7ee7e0,#f2a6d8", "#2b2f77,#e59ad2", "#4047a8,#f4c08b", "#f2a6d8,#f6d27a"].map((g) => <div key={g} className="size-[84px] shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 50% 45%, #1a1f55 45%, ${g.split(",")[0]} 75%, ${g.split(",")[1]})` }} />)}</div>}
    </div>
  );
}
