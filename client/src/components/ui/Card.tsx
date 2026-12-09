import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for compatibility; cards no longer move on hover. */
  hoverable?: boolean;
  variant?: "default" | "elevated" | "outlined";
}

// A sheet laid on the newsprint. Used for forms and panels, never for stories.
const Card: React.FC<CardProps> = ({
  children,
  className = "",
  variant = "default",
}) => {
  const variantClasses = {
    default: "bg-sheet border border-rule-soft",
    elevated:
      "bg-sheet border border-rule-soft shadow-[0_12px_32px_-18px_rgba(0,0,0,0.4)]",
    outlined: "bg-transparent border-2 border-rule",
  };

  return (
    <div className={`${variantClasses[variant]} ${className}`}>{children}</div>
  );
};

export const CardHeader: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => (
  <div className={`border-b border-rule-soft px-6 py-5 ${className}`}>
    {children}
  </div>
);

export const CardBody: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => (
  <div className={`p-6 ${className}`}>{children}</div>
);

export const CardFooter: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => (
  <div className={`border-t border-rule-soft px-6 py-4 ${className}`}>
    {children}
  </div>
);

export default Card;
