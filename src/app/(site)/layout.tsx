import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Assistant } from "@/components/site/Assistant";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /><Assistant /></>);
}
