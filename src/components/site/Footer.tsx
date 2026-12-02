import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { footerColumns } from "@/content/nav";
import { Logo } from "./Icon";

const hubs = [["Product", "How the platform works", "/platform-overview"], ["Sales", "Talk through your use case", "/contact-us"], ["Support", "Setup and troubleshooting", "/help"], ["Security", "How data is protected", "/trust"], ["Partners", "Build and sell with us", "/partner"], ["Careers", "Join the team", "/careers"]];

export function CtaBand({ title = "Ready to see the results for yourself?" }: { title?: string }) {
  return (
    <section className="bg-ink px-5 py-20 text-center">
      <h2 className="h2 mx-auto max-w-2xl !text-white">{title}</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/request-a-demo" className="btn-blue">Book a demo</Link>
        <Link href="/signup" className="btn-light">Start with AgentWhisper</Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="wrap py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div><Logo light /><p className="mt-5 max-w-[260px] text-[14px] text-white/60">AI agents, real-time assistance and conversation intelligence on one platform.</p></div>
          {footerColumns.map((c) => (
            <div key={c.title}>
              <p className="eyebrow mb-4 !text-white/50">{c.title}</p>
              {c.links.map((l) => <Link key={l.href} href={l.href} className="block py-2 text-[15px] hover:text-white/60">{l.label}</Link>)}
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <div><p className="text-[14px] text-white/60">Language</p><p className="mt-3 text-[15px]">English</p></div>
          <Link href="/signup" className="group flex items-center gap-1">
            <span className="rounded-full bg-brand px-5 py-2 font-display text-[16px] font-bold uppercase italic">Whisper mode</span>
            <span className="grid size-10 place-items-center rounded-full bg-brand group-hover:translate-x-1 transition-transform"><ArrowRight size={18} /></span>
          </Link>
        </div>
        <div className="mt-10 grid gap-6 rounded-2xl bg-[#232326] p-6 sm:grid-cols-2 lg:grid-cols-3 lg:p-8">
          {hubs.map(([t, d, h]) => <Link key={t} href={h} className="text-[14px]"><b className="block">{t}</b><span className="text-white/60">{d}</span></Link>)}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap gap-x-6 gap-y-2 py-5 text-[13px] text-white/60">
          <span>© {new Date().getFullYear()} AgentWhisper</span>
          <Link href="/legal/terms-of-service">Terms of Service</Link>
          <Link href="/legal/privacy-policy">Privacy Policy</Link>
          <Link href="/legal/applicant-privacy-notice">Applicant Privacy Notice</Link>
          <Link href="/legal">All legal documents</Link>
        </div>
      </div>
    </footer>
  );
}
