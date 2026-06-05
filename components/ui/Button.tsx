import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "glass";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  showIcon?: boolean;
};

export function Button({ href, children, variant = "primary", className, type = "button", disabled, showIcon = true }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary/60 disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary"
      ? "bg-electric-flow text-white shadow-glow hover:scale-[1.02]"
      : "glass text-on-surface hover:border-primary/50 hover:bg-white/10",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {showIcon ? <ArrowUpRight size={16} /> : null}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} disabled={disabled}>
      {children}
      {showIcon ? <ArrowUpRight size={16} /> : null}
    </button>
  );
}
