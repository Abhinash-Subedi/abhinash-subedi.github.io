import type { Metadata } from "next";
import { HealthUpdatesSection } from "@/components/HealthUpdatesSection";

export const metadata: Metadata = {
  title: "Health Updates",
  description:
    "Curated public health news briefings, research, policies, and developments from Nepal and around the world.",
};

export default function HealthUpdatesPage() {
  return (
    <div className="bg-[var(--color-background)]">
      <HealthUpdatesSection showViewAll={false} />
    </div>
  );
}
