import { useState } from "react";

import "../../App.css";
import "./shaders.css";

import TopNav from "./topNav";
import Header from "./header";
import { categoryIcons } from "../../icons";
import Body from "./body";
import Projects from "./projects";
import ProjectSection from "./projectsSection";

function Home() {
  const categories = ["ALL", "GAME", "CODE", "ART", "WRITING", "MUSIC"];
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  return (
    <>
      <Header />

      <TopNav
        categories={categories}
        onSelect={setSelectedCategory}
        images={categoryIcons}
        selected={selectedCategory}
      />

      <Body />

      <ProjectSection/>
    </>
  );
}

export default Home;