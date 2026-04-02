import ProjectsSection from "../components/ProjectsSection";
import { projects } from "../data/portfolioData";

export default function ProjectsPage() {
  return <ProjectsSection items={projects} />;
}
