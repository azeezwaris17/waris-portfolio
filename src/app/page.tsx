import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import CredentialsSection from "@/components/sections/CredentialsSection";
import HeroSection from "@/components/sections/HeroSection";
import JourneySection from "@/components/sections/JourneySection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TechStackSection from "@/components/sections/TechStackSection";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <JourneySection />
      <CredentialsSection />
      <ContactSection />
    </main>
  );
}
