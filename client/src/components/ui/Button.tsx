import React from "react";
import LoadingSpinner from "./LoadingSpinner";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

// Square-cut buttons set in the condensed label face. Destructive actions are
// outlined, never filled, so they can't be mistaken for the main action.
const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  icon,
  children,
  className = "",
  disabled,
  ...props
}) => {
  const variantClasses = {
    primary: "bg-press text-press-on border-2 border-press hover:bg-press/90",
    secondary: "bg-ink text-paper border-2 border-ink hover:bg-ink/85",
    outline:
      "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-paper",
    ghost:
      "bg-transparent text-ink border-2 border-transparent hover:border-rule-soft hover:bg-sheet",
    danger:
      "bg-transparent text-danger border-2 border-danger hover:bg-danger hover:text-paper",
  };

  const sizeClasses = {
    sm: "min-h-[40px] px-3 text-label",
    md: "min-h-[44px] px-5 text-meta",
    lg: "min-h-[52px] px-7 text-ui",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-label transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={isLoading || disabled}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? (
        <LoadingSpinner size="sm" color="current" />
      ) : icon ? (
        <span aria-hidden="true">{icon}</span>
      ) : null}
      {children}
    </button>
  );
};

export default Button;
