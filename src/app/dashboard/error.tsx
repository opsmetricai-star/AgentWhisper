"use client";
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return <div className="card p-8 text-center"><h1 className="text-[22px]">This page could not load</h1><p className="mt-2 text-[14px]">{error.message}</p><button onClick={reset} className="btn-blue mt-4">Try again</button></div>;
}
