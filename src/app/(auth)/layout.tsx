import Link from "next/link";
import { Logo } from "@/components/site/Icon";
export default function Layout({ children }: { children: React.ReactNode }) {
  return <main className="dawn flex min-h-screen flex-col items-center justify-center gap-8 p-5"><Link href="/"><Logo /></Link>{children}</main>;
}
