import useSectionScroll from "@/lib/useSectionScroll";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import FloatingContact from "@/components/site/FloatingContact";

export default function SiteLayout({ children }) {
  useSectionScroll();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <FloatingContact />
    </div>
  );
}
