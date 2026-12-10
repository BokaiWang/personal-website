"use client";
import classNames from "classnames";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/public/logo.png";
import HamburgerMenu from "./HamburgerMenu";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("Intro");
  const navLinks: { title: string; href: string }[] = [
    { title: "About", href: "/#about" },
    { title: "Experience", href: "/#experience" },
    { title: "Projects", href: "/#projects" },
    // { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/#contact" },
  ];
  return (
    <div className="sticky top-0 z-10 w-full bg-brand-900 dark:bg-darkMode-900">
      <nav
        aria-label="Main"
        className="flex justify-between px-3 py-1 text-lg text-snow-500"
      >
        <Link
          href="/"
          aria-label="Home"
          className="flex min-h-[44px] items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image src={Logo} alt="" width={100} />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <HamburgerMenu navLinks={navLinks} />
          <ul role="list" className="hidden items-center gap-2 md:flex lg:gap-5">
            {navLinks.map((link) => (
              <li key={link.title}>
                <Link
                  className={classNames({
                    "flex min-h-[44px] items-center rounded-2xl px-4 transition-colors hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 dark:hover:bg-darkMode-600":
                      true,
                    "bg-brand-800 dark:bg-darkMode-600":
                      activeSection === link.title,
                  })}
                  href={link.href}
                  onClick={() => setActiveSection(link.title)}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
