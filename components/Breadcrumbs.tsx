"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();

  // Skip breadcrumbs on home page
  if (pathname === "/") return null;

  const pathSegments = pathname.split("/").filter(Boolean);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    ...pathSegments.map((segment, index) => {
      const href = "/" + pathSegments.slice(0, index + 1).join("/");
      const name = segment
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

      return { name, href };
    })
  ];

  // Truncate long breadcrumb paths on mobile
  const getVisibleBreadcrumbs = () => {
    // Always show full breadcrumbs on desktop
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      return breadcrumbs;
    }

    // On mobile, show fewer items
    if (breadcrumbs.length <= 3) return breadcrumbs;
    if (breadcrumbs.length <= 4) return [breadcrumbs[0], ...breadcrumbs.slice(-2)];

    // On mobile with long paths, show: Home ... [last item]
    return [
      breadcrumbs[0], // Home
      { name: "...", href: "#" },
      ...breadcrumbs.slice(-1) // Last item only
    ];
  };

  const visibleBreadcrumbs = getVisibleBreadcrumbs();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-30 flex items-center py-2 sm:py-3 px-3 sm:px-4 lg:px-6 bg-white border-b border-light-gray overflow-x-auto whitespace-nowrap scrollbar-hide"
      aria-label="Breadcrumb"
    >
      {visibleBreadcrumbs.map((crumb, index) => {
        const isLastItem = index === visibleBreadcrumbs.length - 1;

        return (
          <div key={crumb.href} className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            {index > 0 && (
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
            )}
            {crumb.name === "..." ? (
              <span className="text-gray-400 font-mono px-2 py-1 bg-light-gray rounded text-xs sm:text-sm">
                •••
              </span>
            ) : isLastItem ? (
              <span className="text-carbon-black font-mono font-medium text-xs sm:text-sm truncate max-w-[120px] sm:max-w-[200px] md:max-w-[250px] lg:max-w-none">
                {crumb.name}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-neon-blue hover:text-electric-blue transition-colors font-mono text-xs sm:text-sm whitespace-nowrap"
              >
                <span className="max-w-[80px] sm:max-w-[120px] truncate inline-block">
                  {crumb.name}
                </span>
              </Link>
            )}
          </div>
        );
      })}
    </motion.nav>
  );
}