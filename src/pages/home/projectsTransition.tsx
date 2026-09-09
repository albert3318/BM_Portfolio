import { useNavigate } from "react-router-dom";
import type { Project } from "./projectData";
import "./projectsTransition.css";
import { useEffect } from "react";

type Props = {
  project: Project | null;
};


function ProjectTransition({ project }: Props) {
  const navigate = useNavigate();

    useEffect(() => {
    if (!project) return;

    const timer = setTimeout(() => {
      navigate("/combat");
    }, 2000);

    return () => clearTimeout(timer);
  }, [project, navigate]);

  if (!project) {
    return null;
  }

return (
  <div
    className="
      fixed
      inset-0
      z-50
      bg-black/70
      flex
      flex-col
      items-center
      justify-center
      animate-fadeIn
    "
  >

    <div className="flash-effect" />
    <div className="transition-triangle triangle-top-left" />
    <div className="transition-triangle triangle-bottom-right" />
    <img
    src={project.image}
    alt={project.title}
    className="
    w-64
    h-64
    object-cover
    animate-projectReveal
    "
    />

    <h2
      className="
        text-white
        text-3xl
        mt-6
      "
    >
      {project.title}
    </h2>

  </div>
);
}

export default ProjectTransition;