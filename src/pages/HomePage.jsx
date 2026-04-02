import { Fragment } from "react";
import HeroSection from "../components/HeroSection";
import {
  resumeUrl,
  typewriterTitles,
} from "../data/portfolioData";

export default function HomePage() {
  return (
    <Fragment>
      <HeroSection titles={typewriterTitles} resumeUrl={resumeUrl} />
    </Fragment>
  );
}
