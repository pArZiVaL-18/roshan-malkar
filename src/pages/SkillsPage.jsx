import SkillsSection from "../components/SkillsSection";
import { skillCategories } from "../data/portfolioData";

export default function SkillsPage() {
  return <SkillsSection categories={skillCategories} />;
}
