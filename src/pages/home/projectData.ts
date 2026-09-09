import { projectIcons } from "../../icons";

export type Project = {
  title: string;
  image: string;
  category: string;
  link: string;
};

export const projectData = {

  combatSystem: {
    title: "Combat System Prototype",
    image: projectIcons.combatSystem,
    category: "GAME",
    link: "/combat"
  },
  
  characterArt: {
    title: "Character Illustration",
    image: projectIcons.characterArt,
    category: "GAME",
    link: "/art"
  },

  ABC: {
    title: "Yeah ABC, 123",
    image: projectIcons.characterArt,
    category: "GAME",
    link: "/abc"
  }

};