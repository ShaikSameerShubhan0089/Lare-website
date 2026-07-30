import type { Metadata } from "next";
import { DashboardClient } from "@/components/forms/DashboardClient";

export const metadata: Metadata = {
  title: "Your applications",
  description: "Track the status of your LARE job applications.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
