import SelectedResearch from "@/components/SelectedResearch";
import Publications from "@/components/Publications";
// import AwardsAndAffiliations from "@/components/AwardsAndAffiliations";
import RicaPlatformSnapshot from "@/components/rica/RicaPlatformSnapshot";
import Testimonials from "@/components/Testimonials";
import StatsMarquee from "@/components/StatsMarquee";
import HeroSection from "@/components/HeroSection";
import LogoStrip from "@/components/LogoStrip";
import AboutSnippet from "@/components/AboutSnippet";
import WorkGrid from "@/components/WorkGrid";
import AboutSectionGrid from "@/components/AboutSectionGrid";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-[#0C0C0C] overflow-x-clip">
      <HeroSection />
      <LogoStrip />
      <AboutSnippet />
      {/* <AboutSectionGrid/> */}
      <WorkGrid />
      <SelectedResearch />
      <Publications />
      {/* <AwardsAndAffiliations /> */}
      <RicaPlatformSnapshot />
      {/* <Testimonials /> */}
      <StatsMarquee />
    </div>
  );
}
