"use client";

import { PageTransitionProvider } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CursorFollower } from "@/components/motion/CursorFollower";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { usePathname } from "next/navigation";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  useGsapReveal();

  return (
    <PageTransitionProvider>
      <CursorFollower />
      <SmoothScroll />
      <ScrollProgress />
      {!isAdmin && <Header />}
      <div key={pathname} className="flex-1 flex flex-col">
        {children}
      </div>
      {!isAdmin && <Footer />}
    </PageTransitionProvider>
  );
}