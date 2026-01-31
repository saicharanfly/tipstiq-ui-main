"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

// ✅ Central place to manage protected app areas
const APP_ROUTE_PREFIXES = [
  "/dashboard",
  "/creator",
];

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // ✅ Detect if current page is part of app/dashboard areas
  const isAppArea = APP_ROUTE_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  return (
    <>
      {/* 🌍 Public Header */}
      {!isAppArea && <Header />}

      {/* 📄 Page Content */}
      <main className={!isAppArea ? "pt-[72px]" : ""}>
        <PageTransition>{children}</PageTransition>
      </main>

      {/* 🌍 Public Footer */}
      {!isAppArea && <Footer />}
    </>
  );
}
