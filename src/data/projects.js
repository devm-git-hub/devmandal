// Add or remove projects here — the Projects section and filters
// are generated entirely from this array.

import ppImg from "../assets/pp.png";
import pp2Img from "../assets/pp2.png";

export const projectFilters = ["All", "Full Stack", "Frontend", "Java", "Backend"];

export const projects = [
  {
    title: "AI Resume Screening System",
    category: "Full Stack",
    problem:
      "Recruiters spend hours manually screening resumes against job requirements.",
    description:
      "A full-stack platform where candidates upload resumes and recruiters get an automated match score against job listings, with separate recruiter and candidate dashboards.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "AI/ML"],
    features: [
      "Resume upload & parsing",
      "Candidate–job match scoring",
      "Recruiter dashboard",
      "Candidate dashboard",
      "Job browsing",
    ],
    github: "https://github.com/devm-git-hub", // TODO: link the specific repo
    live: "#", // TODO: add live demo link if deployed
    image: ppImg,
  },
  {
    title: "Task Management Application",
    category: "Full Stack",
    problem:
      "Teams need a lightweight, self-hosted way to track tasks without heavyweight tooling.",
    description:
      "A task management app with authenticated user accounts, full CRUD on tasks, and a REST API backed by MongoDB.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Create / update / delete tasks",
      "User authentication",
      "REST API",
      "Database integration",
    ],
    github: "https://github.com/devm-git-hub", // TODO: link the specific repo
    live: "https://noteapp-git-main-devm-git-hubs-projects.vercel.app/",
    image: null,
  },
  {
    title: "E-Learning System",
    category: "Java",
    problem:
      "Students needed a simple portal to access course materials and track learning progress.",
    description:
      "A Java-based e-learning portal with student login, a personal dashboard, and access to learning materials including PDFs and videos.",
    tech: ["JSP", "Servlets", "JDBC", "MySQL"],
    features: [
      "Login / register",
      "Student dashboard",
      "Learning materials library",
      "PDF & video resources",
    ],
    github: "https://github.com/devm-git-hub", // TODO: link the specific repo
    live: "#",
    image: null,
  },
  {
    title: "Media Search App",
    category: "Frontend",
    problem:
      "Wanted a fast, single-page way to search across photos, videos, and GIFs from one place.",
    description:
      "A React app that queries public media APIs to search photos, videos, and GIFs with a responsive, fast-loading grid layout.",
    tech: ["React", "REST APIs", "Tailwind CSS"],
    features: ["Live search", "Photo / video / GIF results", "Responsive grid"],
    github: "https://github.com/devm-git-hub",
    live: "https://media-search-git-main-devm-git-hubs-projects.vercel.app/",
    image: ppImg,
  },
  {
    title: "Portfolio Website",
    category: "Frontend",
    problem: "Needed a personal site to showcase projects and skills to recruiters.",
    description:
      "This personal portfolio — built with React and Tailwind CSS, focused on clean component architecture and performance.",
    tech: ["React", "Tailwind CSS", "Vite"],
    features: ["Responsive layout", "Reusable components", "Fast load time"],
    github: "https://github.com/devm-git-hub/devmandal",
    live: "#",
    image: pp2Img,
  },
];
