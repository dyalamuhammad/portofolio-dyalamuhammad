import Header from "../components/layout/header";
import Footer from "../components/layout/footer";
import CursorSpotlight from "../components/ui/cursor-spotlight";
import ScrollProgress from "../components/ui/scroll-progress";
import AnalyticsTracker from "../components/analytics-tracker";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CursorSpotlight />
      <ScrollProgress />
      <AnalyticsTracker />
      <Header />
      <main className="pt-[16px]">{children}</main>
      <Footer />
    </>
  );
}
