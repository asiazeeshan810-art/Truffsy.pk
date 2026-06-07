import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--t-orange)" }}>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBanner />
        <Navbar />
      </div>
      <main className="flex-1">{children}</main>
      <Footer />
      <Cart />
    </div>
  );
}
