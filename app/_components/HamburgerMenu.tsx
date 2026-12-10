"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { IoMenuSharp } from "react-icons/io5";
import { IoMdCloseCircleOutline } from "react-icons/io";
import Link from "next/link";

interface Props {
  navLinks: { title: string; href: string }[];
}

const HamburgerMenu = ({ navLinks }: Props) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const navigationRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const dismissOnOutsidePress = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePress);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={navigationRef}
      className="relative flex items-center md:hidden"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-label="Navigation menu"
        aria-expanded={open}
        aria-controls={menuId}
        className="grid h-11 w-11 place-items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        {open ? (
          <IoMdCloseCircleOutline aria-hidden="true" className="h-6 w-6" />
        ) : (
          <IoMenuSharp aria-hidden="true" className="h-6 w-6" />
        )}
      </button>
      <ul
        id={menuId}
        hidden={!open}
        role="list"
        className="absolute right-0 top-full z-10 mt-1 min-w-[11rem] rounded-lg border border-brand-100 bg-brand-900 p-2 text-snow-500 shadow-md dark:bg-darkMode-700"
      >
        {navLinks.map((link) => (
          <li key={link.title}>
            <Link
              className="flex min-h-[44px] items-center rounded-md px-3 hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 dark:hover:bg-darkMode-600"
              href={link.href}
              onClick={closeMenu}
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HamburgerMenu;
