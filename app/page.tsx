import { AboutSection } from "@/components/about-section";
import { CareerRoadmap } from "@/components/career-roadmap";
import { CaseStudies } from "@/components/case-studies";
import { ContactFooter } from "@/components/contact-footer";
import { FeaturedProject } from "@/components/featured-project";
import { HeroSection } from "@/components/hero-section";
import { InternshipEvidence } from "@/components/internship-evidence";
import { SiteHeader } from "@/components/site-header";
import { SkillsMap } from "@/components/skills-map";
import { SupportingProjects } from "@/components/supporting-projects";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">跳到主要内容</a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <InternshipEvidence />
        <CaseStudies />
        <FeaturedProject />
        <SupportingProjects />
        <SkillsMap />
        <CareerRoadmap />
      </main>
      <ContactFooter />
    </>
  );
}
