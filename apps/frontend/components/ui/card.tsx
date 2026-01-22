"use client";

import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-800/70 bg-slate-900/40 p-6 shadow-xl shadow-slate-900/60 backdrop-blur",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
