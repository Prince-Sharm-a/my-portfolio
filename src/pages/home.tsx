import AboutSection from "@/components/AboutSection";
import CertificationSection from "@/components/CertificationSection";
import ContactFooter from "@/components/ContactFooter";
import ExperienceSection from "@/components/ExperienceSection";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import Topbar from "@/components/Topbar";
import WorkSection from "@/components/WorkSection";
import "./home.css";

export default function Home() {
  return (
    <main>
      <Topbar />
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <SkillsSection />
      <CertificationSection />
      <ExperienceSection />
      <ContactFooter />
    </main>
  );
}
