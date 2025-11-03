import React from "react";
import "../styles/global.css";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import ExperienceCard from "../components/ExperienceCard";
import ProjectCard from "../components/ProjectCard";
import {
  UserIcon,
  BriefcaseIcon,
  BookIcon,
  CodeIcon,
  SmileIcon,
  LayersProjectIcon,
} from "../components/icons";
import { siteContent } from "../data/content";

const IndexPage = () => {
  const { hero, about, experience, projects } = siteContent;
  const projectIconMap = {
    code: <CodeIcon />,
    smile: <SmileIcon />,
    layers: <LayersProjectIcon />,
  };
  return (
    <main className="main">
      <div className="container">
        {/* Two Column Layout */}
        <div className="grid">
          {/* Left Column - Hero */}
          <Hero
            name={hero.name}
            title={hero.title}
            specialty={hero.specialty}
            currentRole={hero.currentRole}
            resumeUrl={hero.resumeUrl}
            email={hero.email}
            socialLinks={hero.socialLinks}
          />

          {/* Right Column - About & Experience */}
          <div className="right-column">
            {/* About */}
            <section className="about-section">
              <SectionHeader
                icon={<UserIcon />}
                title={siteContent.about.title}
              />
              <p>{siteContent.about.description}</p>
            </section>

            {/* Experience */}
            <section className="experience-section">
              <SectionHeader
                icon={<BriefcaseIcon />}
                title={siteContent.experience.title}
              />
              {siteContent.experience.items.map((exp, index) => (
                <ExperienceCard
                  key={index}
                  title={exp.title}
                  company={exp.company}
                  companyLogo={exp.companyLogo}
                  duration={exp.duration}
                  responsibilities={exp.responsibilities}
                />
              ))}
            </section>
          </div>
        </div>

        {/* Projects Section - Full Width Below */}
        <section className="projects-section">
          <SectionHeader icon={<BookIcon />} title={projects.title} />
          <div className="projects-grid">
            {projects.items.map((project, index) => (
              <ProjectCard
                key={index}
                icon={projectIconMap[project.iconType]}
                title={project.title}
                description={project.description}
                tags={project.tags}
                link={project.link}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Mihir Deshpande</p>
      </footer>
    </main>
  );
};

export default IndexPage;

export const Head = () => <title>Mihir Deshpande - Software Engineer</title>;
