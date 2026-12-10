import Image from "next/image";
import React, { FC } from "react";
import SkillBadge from "./SkillBadge";
import { FiExternalLink } from "react-icons/fi";
import LinkButtonWithIcon from "./LinkButtonWithIcon";
import { FaSquareGithub } from "react-icons/fa6";
import type { ProjectData } from "../data";

const Project: FC<ProjectData> = ({
  title,
  description,
  skills,
  image,
  remoteRepoUrl,
  liveDemoUrl,
  caseStudy,
}) => {
  const badges = skills.map((skill) => (
    <SkillBadge key={skill}>{skill}</SkillBadge>
  ));
  const projectLinks = (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-2 text-center sm:flex sm:flex-wrap [&>a]:min-h-[44px] [&>a]:px-2 [&>a]:text-sm [&>a]:focus-visible:outline [&>a]:focus-visible:outline-2 [&>a]:focus-visible:outline-offset-2 sm:[&>a]:px-4 sm:[&>a]:text-base">
      <LinkButtonWithIcon href={liveDemoUrl} icon={FiExternalLink}>
        Live demo
      </LinkButtonWithIcon>
      <LinkButtonWithIcon href={remoteRepoUrl} icon={FaSquareGithub} secondary>
        Source code
      </LinkButtonWithIcon>
    </div>
  );

  if (caseStudy) {
    const titleId = `${caseStudy.id}-title`;

    return (
      <article
        id={caseStudy.id}
        aria-labelledby={titleId}
        className="col-span-full min-w-0 scroll-mt-20 rounded-xl border border-brand-300 bg-brand-200/50 shadow-md dark:border-darkMode-400 dark:bg-darkMode-600"
      >
        <header className="px-4 pb-5 pt-5 sm:px-6 sm:pt-6">
          <h3 id={titleId} className="text-3xl font-semibold sm:text-4xl">
            {title}
          </h3>
          <p className="mt-2 max-w-prose leading-relaxed sm:text-lg">
            {description}
          </p>
          <div className="mt-4">{projectLinks}</div>
        </header>
        <div className="overflow-hidden border-y border-brand-300 dark:border-darkMode-400 sm:mx-6 sm:rounded-lg sm:border">
          <Image
            src={image}
            alt={caseStudy.previewAlt}
            sizes="(min-width: 1080px) 980px, (min-width: 640px) calc(100vw - 100px), calc(100vw - 34px)"
            className="h-auto w-full"
          />
        </div>
        <div className="px-4 py-5 sm:px-6 sm:py-6">
          <h4 className="text-lg font-semibold">What I built</h4>
          <p className="mt-1 max-w-prose leading-relaxed">
            {caseStudy.implementation}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">{badges}</div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-brand-300 bg-brand-200/50 shadow-md dark:border-darkMode-400 dark:bg-darkMode-600">
      <div className="relative aspect-[2/1] border-b border-brand-300 bg-brand-100 dark:border-darkMode-400 dark:bg-darkMode-700">
        <Image
          src={image}
          alt={`${title} project preview`}
          fill
          sizes="(min-width: 1080px) 502px, (min-width: 800px) calc(50vw - 38px), (min-width: 640px) calc(100vw - 50px), calc(100vw - 34px)"
          className="object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="font-semibold text-xl">{title}</h3>
        <p className="mt-2 leading-relaxed">{description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{badges}</div>
        <div className="mt-auto pt-4">{projectLinks}</div>
      </div>
    </article>
  );
};

export default Project;
