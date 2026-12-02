"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function Bars({ data, label }: { data: { name: string; value: number }[]; label: string }) {
  if (!data.some((d) => d.value)) return <p className="py-10 text-center text-[13px]">No data yet.</p>;
  return (
    <div className="h-[220px]" role="img" aria-label={label + ": " + data.map((d) => `${d.name} ${d.value}`).join(", ")}>
      <ResponsiveContainer><BarChart data={data} margin={{ left: -20 }}><CartesianGrid vertical={false} stroke="#eee" /><XAxis dataKey="name" tick={{ fontSize: 11 }} interval="preserveStartEnd" /><YAxis allowDecimals={false} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="value" name={label} fill="#2158e0" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
    </div>
  );
}
