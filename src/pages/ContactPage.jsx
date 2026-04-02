import ContactSection from "../components/ContactSection";
import { contactInfo, resumeUrl } from "../data/portfolioData";

export default function ContactPage() {
  return <ContactSection contact={contactInfo} resumeUrl={resumeUrl} />;
}
