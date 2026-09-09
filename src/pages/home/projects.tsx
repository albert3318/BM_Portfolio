import React from "react";
import { projectData, type Project } from "./projectData";

type Props = {

  projects: string[];
  onProjectClick: (project: Project) => void;

};

const Projects: React.FC<Props> = ({
  projects,
  onProjectClick,
}) => {

  const resolvedProjects =
    projects
      .map(name => projectData[name as keyof typeof projectData]).filter(Boolean);

      const filteredProjects = resolvedProjects;

  return (

    <div className="w-full px-6 md:px-16 py-20">

      <h2 className="text-white text-4xl font-bold mb-10">

        PROJECTS

      </h2>

      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-6
      ">

        {filteredProjects.map(project => (

          <div
            key={project.title}
            onClick={() => onProjectClick(project)}
            className="
              group
              relative
              overflow-hidden
              rounded-xl
              hover:scale-105
              transition-transform
              duration-300
            "
          >

            <img
              src={project.image}
              alt={project.title}
              className="
                w-full
                h-64
                object-cover
              "
            />

            <div className="
              absolute
              inset-0
              bg-black/60
              opacity-0
              group-hover:opacity-100
              transition-opacity
              duration-300
              flex
              items-center
              justify-center
            ">

              <h3 className="text-white">

                {project.title}

              </h3>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
};

export default Projects;