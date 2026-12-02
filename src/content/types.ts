import type { Kind } from "@/components/site/Visuals";

export type Item = [title: string, text: string];
export type Block =
  | { t: "demo" }
  | { t: "logos" }
  | { t: "cards"; title: string; intro?: string; items: Item[]; cols?: 2 | 3 | 4; tone?: "mist" | "dark" }
  | { t: "rows"; title?: string; intro?: string; rows: { title: string; text: string; points?: string[]; kind: Kind }[] }
  | { t: "feature"; title: string; text: string; kind: Kind; points?: string[]; tone?: "mist" | "dark" }
  | { t: "scenarios"; title: string }
  | { t: "lifecycle" }
  | { t: "faq"; items: Item[] }
  | { t: "resources" };

export type Page = {
  slug: string; name: string; title: string; intro: string; meta?: string;
  hero: "split" | "center" | "industry";
  blocks: Block[]; cta: string;
};
