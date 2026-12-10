import React from "react";
import SectionHeader from "../_components/SectionHeader";
import Project from "../_components/Project";
import { projectData } from "../data";

const Projects = () => {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1080px] scroll-m-20 px-4 sm:px-6"
    >
      <SectionHeader>Projects</SectionHeader>
      <div className="grid grid-cols-1 gap-6 min-[800px]:grid-cols-2">
        {projectData.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
