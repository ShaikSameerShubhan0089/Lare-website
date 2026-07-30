"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";

/**
 * LazyMotion + the `domAnimation` feature bundle instead of the full `motion`
 * runtime. There are ~37 animated mount points across the site, and shipping the
 * complete feature set to every one of them was the single largest contributor to
 * total blocking time.
 *
 * `strict` makes `motion.*` throw, so a stray full-runtime import can't creep back
 * in unnoticed — components must use `m.*`.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <LazyMotion features={domAnimation} strict>
        <AuthProvider>{children}</AuthProvider>
      </LazyMotion>
    </ThemeProvider>
  );
}
