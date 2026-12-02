import Link from "next/link";
export const metadata = { title: "Setup required" };
export default function Setup() {
  return <main className="dawn grid min-h-screen place-items-center p-5"><div className="card max-w-[600px] p-8"><h1 className="text-[27px]">Connect Supabase to use the application</h1><ol className="mt-4 list-decimal space-y-2 pl-5 text-[14px]"><li>Create a Supabase project.</li><li>Run the SQL files in supabase/migrations in order.</li><li>Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.</li><li>Restart or redeploy.</li></ol><Link href="/" className="btn-blue mt-6">Back to website</Link></div></main>;
}
