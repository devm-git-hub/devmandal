// Add/remove skills freely — icons come from react-icons (already a dependency).
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaAws,
  FaDatabase,
} from "react-icons/fa";
import { SiTailwindcss, SiC, SiExpress, SiMongodb, SiMysql, SiVite, SiRedux, SiBootstrap } from "react-icons/si";

export const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#3C873A" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "REST APIs", icon: FaDatabase, color: "#6c7fee" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    category: "Programming",
    skills: [
      { name: "Java", icon: FaJava, color: "#007396" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
    ],
  },
  {
    category: "State Management",
    skills: [{ name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" }],
  },
  {
    category: "Tools & Cloud",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#ffffff" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "AWS (EC2, S3, CloudFront)", icon: FaAws, color: "#FF9900" },
    ],
  },
];
