import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { InterestsSection } from "@/components/InterestsSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { BlogSection } from "@/components/BlogSection";
import { HealthUpdatesSection } from "@/components/HealthUpdatesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CvSection } from "@/components/CvSection";
import { ContactSection } from "@/components/ContactSection";
import { getHealthUpdates } from "@/data/health-update-posts";

export default function HomePage() {
  const updates = getHealthUpdates();

  return (
    <>
      <Hero />
      <AboutSection />
      <InterestsSection />
      <PortfolioSection />
      <BlogSection showViewAll />
      <HealthUpdatesSection updates={updates} showViewAll maxItems={4} />
      <ExperienceSection />
      <CvSection />
      <ContactSection />
    </>
  );
}
