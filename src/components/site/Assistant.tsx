"use client";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { ChatBox } from "./Demo";

export function Assistant() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && <div className="mb-3 flex h-[460px] w-[min(360px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"><p className="bg-brand px-4 py-3 font-display font-medium text-white">Ask anything about AgentWhisper</p><ChatBox scenario="site" greeting="Hello, I'm the AgentWhisper assistant. What would you like to know?" className="min-h-0 flex-1" /></div>}
      <button onClick={() => setOpen(!open)} aria-label={open ? "Close assistant" : "Open assistant"} className="ml-auto grid size-14 place-items-center rounded-full bg-brand text-white shadow-xl">{open ? <X /> : <MessageCircle />}</button>
    </div>
  );
}
