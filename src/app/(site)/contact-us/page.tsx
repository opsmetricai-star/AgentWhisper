import { Suspense } from "react";
import { LeadForm } from "@/components/site/LeadForm";
export const metadata = { title: "Contact us" };
export default function Contact() {
  return <section className="dawn section"><div className="wrap max-w-[760px] text-center"><h1 className="h1">Contact us</h1><p className="mt-5">Tell us about your team and what you want to improve.</p><div className="card mt-10 p-6 md:p-9"><Suspense><LeadForm kind="contact" button="Contact us" /></Suspense></div></div></section>;
}
