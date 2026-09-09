import { useState } from "react";

import Projects from "./projects";
import type { Project } from "./projectData";
import ProjectTransition from "./projectsTransition";

function ProjectSection() {

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);


  function handleProjectClick(project: Project) {
    setSelectedProject(project);

    console.log("Clicked:", project);
  }


  return (
    <>
      <Projects
        projects={[
          "combatSystem",
          "characterArt",
          "ABC"
        ]}
        onProjectClick={handleProjectClick}
      />

      <ProjectTransition
        project={selectedProject}
      />
    </>
  );
}

export default ProjectSection;