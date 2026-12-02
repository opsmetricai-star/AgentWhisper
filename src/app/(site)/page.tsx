import Link from "next/link";
import { EmailCapture, HeroCarousel, IndustryCarousel, Outcomes, PlatformDiagram, ProductAccordion } from "@/components/site/Home";
import { CtaBand } from "@/components/site/Footer";
import { Orb } from "@/components/site/Visuals";
import { industries } from "@/content/nav";
import { Icon } from "@/components/site/Icon";

const why = [
  ["Each interaction improves the next", "One platform records the whole journey, judges how every conversation ended and feeds that back into action."],
  ["Made for high-stakes work", "Designed for regulated teams and complicated cases, where revenue and reputation depend on getting it right."],
  ["A partner for AI-native change", "Guidance, rollout support and a steady release pace so AI works with your systems and on your terms."],
];

export default function Home() {
  return (
    <>
      <section className="pt-12 md:pt-20">
        <div className="rise px-5 text-center">
          <h1 className="h1 mx-auto max-w-[600px]">The AI operating system <br className="hidden md:block" />for customer experience</h1>
          <EmailCapture />
        </div>
        <HeroCarousel />
      </section>
      <section className="bg-[#f7f7f8] py-20 text-center">
        <p className="eyebrow">Designed for teams in demanding industries</p>
        <div className="wrap mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {[...industries.slice(0, 5)].map((i) => (
            <Link key={i.href} href={i.href} className="card group flex h-[150px] flex-col items-center justify-center gap-3 !border-transparent text-ink shadow-sm transition hover:-translate-y-1">
              <Icon name={i.icon} size={34} /><span className="font-display font-medium">{i.label}</span>
              <span className="eyebrow !text-[10px] opacity-0 group-hover:opacity-100">Explore</span>
            </Link>
          ))}
        </div>
      </section>
      <PlatformDiagram />
      <ProductAccordion />
      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="h2 mx-auto max-w-[480px] text-center">Why ambitious teams choose AgentWhisper</h2>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {why.map(([t, d], i) => (
              <article key={t} className="card min-w-0 p-4 pb-6"><Orb variant={i as 0 | 1 | 2} /><div className="px-2"><h3 className="h3 mt-6">{t}</h3><p className="mt-3 text-[14px] leading-relaxed">{d}</p></div></article>
            ))}
          </div>
        </div>
      </section>
      <IndustryCarousel />
      <Outcomes />
      <CtaBand />
    </>
  );
}
