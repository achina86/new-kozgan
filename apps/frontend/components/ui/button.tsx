"use client";

import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ghost" | "solid";
}

export function Button({ variant = "solid", className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "solid"
          ? "bg-brand text-slate-950 hover:bg-brand-dark focus-visible:ring-brand"
          : "border border-slate-800 text-slate-200 hover:border-brand hover:text-brand",
        className
      )}
      {...props}
    />
  );
}
