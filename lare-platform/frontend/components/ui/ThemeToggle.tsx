"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Theme is unknowable on the server; render a same-size placeholder so the
  // header doesn't shift when it resolves.
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} theme` : "Switch theme"}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline",
        "bg-surface/60 text-fg-muted backdrop-blur-sm transition-all duration-300 ease-premium",
        "hover:border-accent/40 hover:text-accent",
        className,
      )}
    >
      {mounted &&
        (isDark ? (
          <Sun className="h-4 w-4" strokeWidth={2} />
        ) : (
          <Moon className="h-4 w-4" strokeWidth={2} />
        ))}
    </button>
  );
}
