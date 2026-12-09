import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
  target?: string;
  download?: boolean | string;
};

// Name kept for existing imports; it is the shared button.
export default function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "primary",
  type = "button",
  target,
  download
}: ButtonProps) {
  const base =
    "group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";
  const styles = {
    primary: "bg-brand text-white hover:bg-[#3a82f5]",
    secondary: "border border-white/20 bg-white/[0.04] text-ink hover:border-brandHi/60 hover:bg-white/[0.08]",
    ghost: "border border-line text-soft hover:border-brandHi/50 hover:text-ink"
  };

  if (href) {
    return (
      <Link href={href} target={target} download={download} onClick={onClick} className={cn(base, styles[variant], className)}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn(base, styles[variant], className)}>
      {children}
    </button>
  );
}
