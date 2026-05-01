import React from "react";
import ProjectCard from "./ProjectCard";

// import your image
import ppImg from "../assets/pp.png";
import pp2Img from "../assets/pp2.png";

const Projects = () => {
  const projects = [
    {
      title: "Media Search App",
      main: "Search photos, videos and GIFs",
      link: "https://media-search-git-main-devm-git-hubs-projects.vercel.app/",
      image: ppImg,
    },
    {
      title: "Portfolio Website",
      main: "My personal portfolio",
      link: "#",
      image: pp2Img,
    },
    {
      title: "Note App",
      main: "Responsive note app built using React and Tailwind CSS",
      link: "https://noteapp-git-main-devm-git-hubs-projects.vercel.app/",
      // image: ppImg,
    },
  ];

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          main={project.main}
          link={project.link}
          image={project.image}
        />
      ))}
    </div>
  );
};

export default Projects;