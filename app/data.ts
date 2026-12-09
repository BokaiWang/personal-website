import GameHub from "@/public/gameHub.png";
import IssueTracker from "@/public/issueTracker.png";
import Proshop from "@/public/proshop.png";
import KotobaDeck from "@/public/kotobaDeck.png";
import { StaticImageData } from "next/image";
import React, { ReactNode } from "react";
import { MdWork } from "react-icons/md";
import { RiGraduationCapFill } from "react-icons/ri";

interface Experience {
  duration: string;
  jobTitle: string;
  location: string;
  company: string;
  description: string | string[];
  link?: { label: string; href: string };
  icon: ReactNode;
  mainSkills?: string[];
}
export const experienceData: Experience[] = [
  {
    duration: "Feb, 2022 -> Nov, 2026",
    jobTitle: "Frontend Developer",
    location: "Toronto, ON",
    company: "Springdel",
    description: [
      "Partnered with QA to diagnose and fix a critical issue affecting about half of Springdel’s customers.",
      "Built and maintained responsive device management interfaces using React, TypeScript, and Redux.",
      "Integrated REST APIs and optimized how the frontend fetched data.",
    ],
    icon: React.createElement(MdWork),
    mainSkills: ["React", "TypeScript", "Redux", "JavaScript"],
  },
  {
    duration: "Sept, 2021 -> Feb, 2022",
    jobTitle: "Web Developer",
    location: "Mississauga, ON",
    company: "Liohan",
    description: [
      "Built a Bubble.io app for family activities and continued developing it after transitioning from intern to contractor.",
      "Added filters and fuzzy search to help users find activities, plus commenting so they could discuss them.",
      "Converted the site into a progressive web app for an app-like experience on mobile.",
    ],
    icon: React.createElement(MdWork),
    mainSkills: ["Bubble.io"],
  },
  {
    duration: "May, 2021 -> Aug, 2021",
    jobTitle: "Developer Intern",
    location: "Toronto, ON",
    company: "Tenatch",
    description: [
      "Maintained and extended COBWEB, a Java and Swing desktop app for agent-based simulations.",
      "Gave users more control over simulations by adding predator behavior settings, disease controls, and vaccination scenarios.",
    ],
    link: { label: "About COBWEB", href: "https://www.cobweb.ca/about" },
    icon: React.createElement(MdWork),
    mainSkills: ["Java", "Swing"],
  },
  {
    duration: "Sept, 2020 -> Dec, 2021",
    jobTitle: "Mobile Application Development",
    location: "Toronto, ON",
    company: "Cambrian at Hanson College",
    description:
      "Studied iOS development with Swift, Android development with Java, and cross-platform mobile web development.",
    icon: React.createElement(RiGraduationCapFill),
  },
  {
    duration: "Jul, 2013 -> Jan, 2016",
    jobTitle: "M.S. in Biochemistry",
    location: "Taipei, Taiwan",
    company: "National Taiwan University",
    description:
      "Researched metabolic syndrome, focusing on the potential effects of bitter melon extract on obesity.",
    icon: React.createElement(RiGraduationCapFill),
  },
];

interface Project {
  title: string;
  description: string;
  skills: string[];
  image: StaticImageData;
  remoteRepoUrl: string;
  liveDemoUrl: string;
}

export const projectData: Project[] = [
  {
    title: "Flashcard",
    description:
      "A full-stack Japanese vocabulary learning platform with secure account and Google authentication, custom deck and flashcard management, guided study sessions, and persistent progress analytics. Built with a React and TypeScript frontend, a NestJS REST API, and PostgreSQL through Prisma.",
    skills: [
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "TanStack Query",
      "Tailwind CSS",
    ],
    image: KotobaDeck,
    remoteRepoUrl: "https://github.com/BokaiWang/flashcard",
    liveDemoUrl: "https://flashcard-frontend-eight.vercel.app/home",
  },
  {
    title: "Proshop",
    description:
      "This a full-stack project that is based on a Udemy course. It has features like pagination, searching and so on. I will be adding new features over time.",
    skills: [
      "ReactJS",
      "ReduxJS",
      "Redux-toolkit",
      "Express.js",
      "MongoDb",
      "react-bootstrap",
      "Restful API",
      "react-hook-form",
    ],
    image: Proshop,
    remoteRepoUrl: "https://github.com/BokaiWang/proshop-v2",
    liveDemoUrl: "https://proshop-v2-9v6v.onrender.com",
  },
  {
    title: "Issue Tracker",
    description:
      "This is a full-stack project where users can log in with their google accounts and keep track of issues and they can visualize the statuses of the issues through a bar graph.",
    skills: ["NextJS", "Prisma", "Tailwind", "RadixUI", "recharts"],
    image: IssueTracker,
    remoteRepoUrl: "https://github.com/BokaiWang/issue-tracker",
    liveDemoUrl: "https://bk-wang-issue-tracker.vercel.app/",
  },
  {
    title: "Game Hub",
    description:
      "The project allows people to search for games. It has features like filtering, sorting, pagination and switching between light/dark mode.",
    skills: [
      "ReactJS",
      "Zustand",
      "react-query",
      "react-router",
      "chakra-ui",
      "Restful API",
    ],
    image: GameHub,
    remoteRepoUrl: "https://github.com/BokaiWang/game-hub",
    liveDemoUrl: "https://bk-wang-gamehub.vercel.app/",
  },
] as const;
