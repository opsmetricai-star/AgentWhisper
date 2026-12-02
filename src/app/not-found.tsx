import Link from "next/link";
export default function NotFound() {
  return <div className="grid min-h-screen place-items-center text-center"><div><h1 className="h1">Page not found</h1><Link href="/" className="btn-blue mt-8">Back to home</Link></div></div>;
}
