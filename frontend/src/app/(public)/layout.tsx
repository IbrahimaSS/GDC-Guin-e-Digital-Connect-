import BandeauMaintenance from "@/components/layout/BandeauMaintenance";
import PublicFooter from "@/components/layout/PublicFooter";
import PublicHeader from "@/components/layout/PublicHeader";
import SupportTawk from "@/components/layout/SupportTawk";
import PageTransition from "@/components/motion/PageTransition";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col">
      <BandeauMaintenance />
      <PublicHeader />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <PublicFooter />
      <SupportTawk />
    </div>
  );
}
