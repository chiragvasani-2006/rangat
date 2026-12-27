import { DemoStrip } from "@/components/home/DemoStrip";
import { FaqSection } from "@/components/home/FaqSection";
import { FeatureOrbitSection } from "@/components/home/FeatureOrbitSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Hero } from "@/components/home/Hero";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { InteractiveStudio } from "@/components/home/InteractiveStudio";
import { OccasionsSection } from "@/components/home/OccasionsSection";
import { PopularPackagesSection } from "@/components/home/PopularPackagesSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { getShowcaseConfig } from "@/lib/admin/site-config";

export default async function HomePage() {
  const showcase = await getShowcaseConfig();

  return (
    <>
      <Hero imageOverrides={showcase.categoryImages} />
      <TrustStrip />
      <OccasionsSection overrides={showcase.categoryOverrides} />
      <InteractiveStudio imageOverrides={showcase.categoryImages} />
      <DemoStrip imageOverrides={showcase.categoryImages} />
      <FeatureOrbitSection />
      <HowItWorksSection />
      <PopularPackagesSection />
      <FaqSection />
      <HomeContactSection bannerImage={showcase.bannerImage} />
      <FinalCtaSection bannerImage={showcase.bannerImage} />
    </>
  );
}
