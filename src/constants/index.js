import {
  web,
  mobile,
  backend,
  creator,
  html,
  css,
  javascript,
  typescript,
  reactjs,
  redux,
  tailwind,
  nodejs,
  Express,
  mongodb,
  nextjs,
  threejs,
  git,
  figma,
  docker,
  JobLane,
  Portfolio,
  ModernPortfolio,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Frontend Developer", icon: web },
  { title: "Full-Stack Developer", icon: mobile },
  { title: "Backend Developer", icon: backend },
  { title: "3D Web Developer", icon: creator },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Next.js", icon: nextjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "Express", icon: Express },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "Docker", icon: docker },
];

// Work history. Each entry: { title, company_name, icon, iconBg, date, points: [] }.
// The Experience section is hidden while this list is empty.
const experiences = [];

// Client testimonials. Each entry: { testimonial, name, designation, company, image }.
// The Feedbacks section is hidden while this list is empty.
const testimonials = [];

const projects = [
  {
    name: "JobLane",
    description:
      "A full-stack MERN job portal where applicants search, save and apply for jobs and track each application, while admins post jobs and manage users and applications.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
      { name: "mongodb", color: "pink-text-gradient" },
    ],
    image: JobLane,
    source_code_link: "https://github.com/osamaayub/JobLane",
  },
  {
    name: "Portfolio Website",
    description:
      "A responsive personal website that presents my work, skills and contact details, built with clean, lightweight HTML and CSS.",
    tags: [
      { name: "html", color: "blue-text-gradient" },
      { name: "css", color: "green-text-gradient" },
      { name: "responsive", color: "pink-text-gradient" },
    ],
    image: Portfolio,
    source_code_link: "https://github.com/osamaayub/Portfolio-Website",
  },
  {
    name: "3D Developer Portfolio",
    description:
      "This site: an interactive portfolio with 3D models, scroll animations and a working contact form, built with React, Three.js and React Three Fiber.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "threejs", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: ModernPortfolio,
    source_code_link: "https://github.com/osamaayub/3D-Developer-Portfolio",
  },
];

export { services, technologies, experiences, testimonials, projects };
