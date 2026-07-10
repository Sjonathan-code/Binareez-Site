import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  size?: "default" | "small";
  variant?: "primary" | "secondary" | "dark";
}

const variants = {
  primary: "bg-[#FCA311] text-[#14213D] hover:-translate-y-0.5 hover:bg-[#ffb52d]",
  secondary: "border border-white/25 bg-white/5 text-white hover:bg-white/10",
  dark: "bg-[#14213D] text-white hover:-translate-y-0.5 hover:bg-[#0B1428]",
};

export function Button({
  children,
  className = "",
  href,
  size = "default",
  type = "button",
  variant = "primary",
  ...props
}: Readonly<ButtonProps>) {
  const styles = [
    "inline-flex items-center justify-center rounded-lg font-bold transition duration-200",
    size === "small" ? "px-4 py-2 text-xs" : "px-5 py-3 text-sm",
    variants[variant],
    className,
  ].join(" ");

  if (href) {
    return (
      <Link className={styles} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} type={type} {...props}>
      {children}
    </button>
  );
}
