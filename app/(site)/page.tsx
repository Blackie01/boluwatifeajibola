import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import LogoStrip from "@/components/LogoStrip";
import AboutSnippet from "@/components/AboutSnippet";
import WorkGrid from "@/components/WorkGrid";

// Code-split below-the-fold interactive sections while keeping SSR HTML intact for SEO
const SelectedResearch = dynamic(
  () => import("@/components/SelectedResearch"),
);
const Publications = dynamic(() => import("@/components/Publications"));
const RicaPlatformSnapshot = dynamic(
  () => import("@/components/rica/RicaPlatformSnapshot"),
);
const StatsMarquee = dynamic(() => import("@/components/StatsMarquee"));

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-[#0C0C0C] overflow-x-clip">
      <HeroSection />
      <LogoStrip />
      <AboutSnippet />
      <WorkGrid />
      <SelectedResearch />
      <Publications />
      <RicaPlatformSnapshot />
      <StatsMarquee />
    </div>
  );
}
