import { ReactNode } from "react";

interface PageShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  backgroundImage?: string;
}

export default function PageShell({
  title,
  subtitle,
  children,
  backgroundImage,
}: PageShellProps) {
  return (
    <main
      className="relative min-h-screen overflow-hidden flex items-center"
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {/* SOFT OVERLAY */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
      )}

      {/* CONTENT */}
      <div className="relative w-full">
        <div className="max-w-4xl mx-auto px-10 py-24">
          <h1 className="text-4xl font-semibold text-[#1C1F24]">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-4 text-lg text-gray-600">
              {subtitle}
            </p>
          )}

          {/* Accent line */}
          <div className="mt-6 w-12 h-[3px] bg-[#4A6FA5] rounded-full" />

          <div className="mt-12 space-y-6 text-gray-700 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
