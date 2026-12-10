import React from "react";
import { FaSquareGithub, FaLinkedin, FaReact } from "react-icons/fa6";
import { HiDownload } from "react-icons/hi";
import { SiNestjs, SiPostgresql, SiTypescript } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";

const techStack = [
  { name: "React", Icon: FaReact },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Next.js", Icon: TbBrandNextjs },
  { name: "NestJS", Icon: SiNestjs },
  { name: "PostgreSQL", Icon: SiPostgresql },
];

const Home = () => {
  return (
    <section
      id="home"
      className="mx-auto w-full px-4 pt-8 sm:w-3/5 sm:px-0 sm:pt-12"
    >
      <article className="flex flex-col gap-3">
        <p className="text-lg font-medium">Kai Wang</p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          Full-Stack Developer
        </h1>
        <p className="max-w-prose text-base leading-relaxed sm:text-xl">
          I spent over four years building React and TypeScript interfaces for
          Springdel&apos;s device management platform. I also built a Japanese
          vocabulary app end to end, from the study interface to the NestJS API
          and PostgreSQL database.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p id="hero-tech-stack" className="text-xl">
            Tech Stack:
          </p>
          <ul
            aria-labelledby="hero-tech-stack"
            role="list"
            className="flex flex-wrap gap-x-4 gap-y-2"
          >
            {techStack.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex items-center gap-1.5 whitespace-nowrap"
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-6 flex-wrap">
          <div className="flex items-center justify-start gap-3">
            <p className="text-xl whitespace-nowrap">Social Media:</p>
            <a
              href="https://github.com/BokaiWang"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-md transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 motion-reduce:transition-none"
            >
              <FaSquareGithub aria-hidden="true" className="w-7 h-7" />
            </a>
            <a
              href="https://www.linkedin.com/in/bo-kai-wang-132257142/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-md transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 motion-reduce:transition-none"
            >
              <FaLinkedin aria-hidden="true" className="w-7 h-7" />
            </a>
          </div>
          <div>
            <a
              className="group transition-transform hover:scale-105 rounded-full py-1 px-3 cursor-pointer flex items-center gap-1 bg-brand-500 dark:bg-brand-800 dark:text-snow-500"
              href="MyResume.pdf"
              download={`Bo-Kai's Resume`}
            >
              Resume{" "}
              <HiDownload className="opacity-70 group-hover:translate-y-1 transition-transform dark:text-snow-500" />
            </a>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Home;
