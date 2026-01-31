import Link from "next/link";

interface JoinTipstiqButtonProps {
  variant?: "primary" | "ghost";
}

export default function JoinTipstiqButton({
  variant = "primary",
}: JoinTipstiqButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition";

  const styles =
    variant === "primary"
      ? "px-8 py-3 bg-[#4A6FA5] text-white hover:opacity-95"
      : "px-8 py-3 border border-gray-300 text-gray-700 hover:border-gray-400";

  return (
    <Link href="/join" className={`${base} ${styles}`}>
      Join Tipstiq
    </Link>
  );
}
