import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex min-h-[calc(100vh-4rem)] flex-col">{children}</div>
      <Footer />
    </>
  );
}
