"use client";
import { useRouter } from "next/navigation";

export default function ClickableCard({
  children,
  href,
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(href)}
      className={`cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${className}`}
    >
      {children}
    </div>
  );
}
