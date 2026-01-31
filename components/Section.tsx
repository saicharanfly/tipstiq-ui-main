import { ReactNode, HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export default function Section({
  children,
  className = "",
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={`
        relative
        py-24
        snap-start
        transition-colors
        duration-300
        ${className}
      `}
    >
      {children}
    </section>
  );
}
