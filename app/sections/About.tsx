import React from "react";
import SectionHeader from "../_components/SectionHeader";

const About = () => {
  return (
    <section id="about" className="scroll-m-20 mx-auto w-full px-4 sm:w-3/5 sm:px-0">
      <SectionHeader>About</SectionHeader>
      <div className="mx-auto max-w-prose space-y-4 text-base leading-relaxed sm:text-xl">
        <p>
          I started in biochemistry research and later studied web development
          in Toronto. I was drawn to the quick feedback I get from debugging. I
          can trace a problem, make a change, and see right away whether it
          worked.
        </p>
        <p>
          I got my start as a developer intern at Tenatch, where I maintained
          and added features to a Java desktop app. Today, I enjoy taking an
          idea all the way to a working app that people can use. I&apos;m open to
          full-time and freelance opportunities.
        </p>
      </div>
    </section>
  );
};

export default About;
