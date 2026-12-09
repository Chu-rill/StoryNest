import React from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const NotFoundPage: React.FC = () => {
  useDocumentTitle("Page not found");
  return (
    <div className="mx-auto max-w-[42rem] py-16 text-center sm:py-24">
      <h1 className="font-head text-head-lg">This page isn’t in the paper</h1>
      <p className="mt-4 font-serif text-lede text-ink-2">
        The link may be mistyped, or the page was taken down. The front page has
        the latest stories.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-press px-5 font-label text-meta text-press-on hover:bg-press/90"
      >
        <Home size={16} aria-hidden="true" />
        Back to the front page
      </Link>
    </div>
  );
};

export default NotFoundPage;
