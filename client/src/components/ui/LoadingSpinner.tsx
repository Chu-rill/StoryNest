import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  /** Legacy colour names map onto the paper's palette. */
  color?: "blue" | "white" | "gray" | "purple" | "green" | "current";
  className?: string;
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  color = "blue",
  className = "",
  text,
}) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
    xl: "h-12 w-12",
  };

  const colorClasses = {
    blue: "text-press-fg",
    green: "text-press-fg",
    purple: "text-press-fg",
    white: "text-press-on",
    gray: "text-ink-3",
    current: "text-current",
  };

  const spinner = (
    <svg
      className={`motion-safe:animate-spin ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M12 2a10 10 0 0 1 10 10h-3a7 7 0 0 0-7-7V2z"
      />
    </svg>
  );

  if (!text) return spinner;

  return (
    <div role="status" className="flex flex-col items-center gap-3">
      {spinner}
      <p className="font-label text-label text-ink-3">{text}</p>
    </div>
  );
};

export const PageLoader: React.FC<{ text?: string }> = ({
  text = "Loading…",
}) => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <LoadingSpinner size="xl" text={text} />
  </div>
);

export const InlineLoader: React.FC<{ text?: string }> = ({ text }) => (
  <LoadingSpinner size="md" text={text} />
);

export const ButtonLoader: React.FC = () => (
  <LoadingSpinner size="sm" color="current" />
);

export default LoadingSpinner;
