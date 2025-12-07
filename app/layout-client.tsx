"use client";

import { HomeNavbar } from "@/components/HomeNavbar";
import { CollapsibleNavigation } from "@/components/CollapsibleNavigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { ThemeWrapper } from "@/components/ThemeWrapper";
import { usePathname } from "next/navigation";

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isChaptersPage = pathname === '/chapters';

  return (
    <ThemeWrapper>
      <div className="min-h-screen bg-off-white">
        {isHomePage || isChaptersPage ? (
          <>
            <HomeNavbar />
            <main className="pt-16">
              {children}
            </main>
            <Footer />
          </>
        ) : (
          <>
            <Breadcrumbs />
            <div className="flex min-h-screen">
              <CollapsibleNavigation />
              <main className="flex-1 bg-white min-h-0 overflow-y-auto">
                <div className="px-1 sm:px-2 lg:px-6 py-1 sm:py-4 lg:py-8 max-w-none">
                  {children}
                </div>
              </main>
            </div>
            <Footer />
          </>
        )}
      </div>
    </ThemeWrapper>
  );
}