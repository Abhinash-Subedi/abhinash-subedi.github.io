import type { Metadata } from "next";
import { HealthUpdatesSection } from "@/components/HealthUpdatesSection";
import { getHealthUpdates } from "@/data/health-update-posts";

export const metadata: Metadata = {
  title: "Health Updates",
  description:
    "Curated public health news briefings, research, policies, and developments from Nepal and around the world.",
};

export default function HealthUpdatesPage() {
  const updates = getHealthUpdates();

  return (
    <div className="bg-[var(--color-background)]">
      <HealthUpdatesSection updates={updates} showViewAll={false} />
    </div>
  );
}
