import React from "react";
import { Link } from "react-router-dom";

// Only links to pages that exist. Add About / Privacy / Terms here once those
// routes are built.
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t-4 border-ink dark:border-rule">
      <div className="mx-auto flex max-w-[80rem] flex-col gap-2 px-4 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:px-6">
        <Link
          to="/"
          className="font-head text-head-sm uppercase text-ink hover:text-press-fg"
        >
          StoryNest
        </Link>
        <p className="font-label text-folio text-ink-3">
          Written by its readers · &copy; {currentYear}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
