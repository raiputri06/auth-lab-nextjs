import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "destructive" | "ghost";
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-zinc-900 text-white hover:bg-zinc-800": variant === "default",
          "border border-zinc-300 bg-white hover:bg-zinc-100": variant === "outline",
          "bg-red-600 text-white hover:bg-red-700": variant === "destructive",
          "hover:bg-zinc-100": variant === "ghost",
        },
        className,
      )}
      {...props}
    />
  );
}
