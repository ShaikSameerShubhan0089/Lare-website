import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { DashboardClient } from "@/components/forms/DashboardClient";

export const metadata: Metadata = pageMeta({
  title: "Your applications",
  description: "Track the status of your LARE job applications.",
  path: "/auth/dashboard",
  noindex: true,
});

export default function DashboardPage() {
  return <DashboardClient />;
}
