import { Sparkles, Headset, Monitor, Wand2, LayoutGrid, ShieldCheck, Users, TrendingUp, HeartHandshake, CreditCard, Plane, Car, Landmark, Stethoscope, Home, ShoppingBag, RadioTower, Luggage, BookOpen, Bot } from "lucide-react";

const map: Record<string, typeof Bot> = { sparkles: Sparkles, headset: Headset, monitor: Monitor, wand: Wand2, grid: LayoutGrid, shield: ShieldCheck, users: Users, trend: TrendingUp, heart: HeartHandshake, card: CreditCard, plane: Plane, car: Car, bank: Landmark, health: Stethoscope, home: Home, bag: ShoppingBag, radio: RadioTower, luggage: Luggage, book: BookOpen };

export function Icon({ name, size = 20, className }: { name?: string; size?: number; className?: string }) {
  const C = map[name ?? ""] ?? Bot;
  return <C size={size} strokeWidth={1.6} className={className} />;
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 ${light ? "text-white" : "text-ink"}`}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M13 2.5c6 0 10.5 4 10.5 9.5S19 21.500 13 21.5c-1.4 0-2.700-.2-3.900-.65L3.500 23.500l1.4-5C3.400 16.700 2.500 14.500 2.500 12c0-5.500 4.5-9.500 10.500-9.500Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8.500 10.500v3M13 8v8M17.500 10.500v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[19px] font-medium tracking-[0.01em]">AgentWhisper</span>
    </span>
  );
}
