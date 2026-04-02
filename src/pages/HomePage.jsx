import { Box } from "@mui/material";
import { useMemo } from "react";
import BackgroundEffects from "../components/BackgroundEffects";
import ContactSection from "../components/ContactSection";
import EducationSection from "../components/EducationSection";
import FooterSection from "../components/FooterSection";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import QuoteSection from "../components/QuoteSection";
import SkillsSection from "../components/SkillsSection";
import SocialRail from "../components/SocialRail";
import {
  contactInfo,
  educationItems,
  navItems,
  projects,
  quoteFallback,
  resumeUrl,
  skillCategories,
  socialLinks,
  typewriterTitles,
} from "../data/portfolioData";
import { useScrollSpy } from "../hooks/useScrollSpy";

export default function HomePage({ mode, onToggleMode }) {
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeSection = useScrollSpy(sectionIds, 190);

  const handleNavigate = (id) => {
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    const headerOffset = 90;
    window.scrollTo({
      top: target.offsetTop - headerOffset,
      behavior: "smooth",
    });
  };

  return (
    <Box sx={{ position: "relative", overflowX: "hidden" }}>
      <BackgroundEffects />
      <Navbar
        navItems={navItems}
        activeSection={activeSection || "home"}
        onNavigate={handleNavigate}
        mode={mode}
        onToggleMode={onToggleMode}
      />
      <SocialRail links={socialLinks} />
      <Box component="main">
        <HeroSection titles={typewriterTitles} resumeUrl={resumeUrl} />
        <QuoteSection fallbackQuote={quoteFallback} />
        <EducationSection items={educationItems} />
        <ProjectsSection items={projects} />
        <SkillsSection categories={skillCategories} />
        <ContactSection contact={contactInfo} resumeUrl={resumeUrl} />
      </Box>
      <FooterSection />
    </Box>
  );
}
