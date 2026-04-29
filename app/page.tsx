import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { BackToTop } from "@/components/layout/BackToTop";
import { PageTransition } from "@/components/layout/PageTransition";

import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { UniqueValueSection } from "@/sections/UniqueValueSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { CertificatesSection } from "@/sections/CertificatesSection";
import { LanguagesSection } from "@/sections/LanguagesSection";
import { ContactSection } from "@/sections/ContactSection";

export default function Home() {
  return (
    <PageTransition>
      <ScrollProgressBar />
      <div className="relative min-h-screen">
        <Navbar />
        <main className="flex flex-col">
          <HeroSection />
          <AboutSection />
          <UniqueValueSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificatesSection />
          <LanguagesSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </PageTransition>
  );
}
