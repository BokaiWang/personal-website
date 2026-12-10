import React, { useEffect } from "react";
import { RiSunLine } from "react-icons/ri";
import { IoMoon } from "react-icons/io5";
import useThemeContext from "../hooks/useThemeContext";
import { ThemeContextType } from "./ThemeProvider";

const ThemeToggle = () => {
  const { theme, setTheme } = useThemeContext() as ThemeContextType;
  const isDarkMode = theme === "dark";

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark mode"
      aria-checked={isDarkMode}
      className="flex min-h-[44px] items-center gap-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      onClick={() => setTheme(isDarkMode ? "light" : "dark")}
    >
      {isDarkMode ? (
        <IoMoon aria-hidden="true" />
      ) : (
        <RiSunLine aria-hidden="true" />
      )}
      <span
        aria-hidden="true"
        className="flex h-6 w-12 items-center rounded-full bg-brand-100 p-1"
      >
        <span className="h-5 w-5 rounded-full bg-brand-500 shadow-md transition-transform motion-reduce:transition-none dark:translate-x-5 dark:bg-stone-600" />
      </span>
    </button>
  );
};

export default ThemeToggle;
