import { PublicChat } from "@/components/app/PublicChat";
export const metadata = { title: "Chat", robots: { index: false } };
export default async function Page({ params }: { params: Promise<{ token: string }> }) { return <PublicChat token={(await params).token} />; }
