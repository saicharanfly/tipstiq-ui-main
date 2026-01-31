"use client";

import useSnapScroll from "@/hooks/useSnapScroll";

export default function HomeClient({
  children,
}: {
  children: React.ReactNode;
}) {
  useSnapScroll();
  return <>{children}</>;
}
