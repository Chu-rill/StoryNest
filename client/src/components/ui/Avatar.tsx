import React, { useState } from "react";

interface AvatarProps {
  src?: string;
  /** Leave empty when the name is printed next to the avatar. */
  alt?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  fallback?: string;
}

// A contributor's square portrait, like a byline photo. Falls back to
// initials on the spot ink when there is no picture or it fails to load.
const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = "",
  size = "md",
  className = "",
  fallback,
}) => {
  const [failed, setFailed] = useState(false);

  const sizeClasses = {
    xs: "w-6 h-6 text-[0.625rem]",
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-lg",
    xl: "w-24 h-24 text-3xl",
  };

  const initials = (fallback || alt || "?").trim().slice(0, 2).toUpperCase();

  return (
    <span
      className={`relative inline-flex flex-shrink-0 items-center justify-center overflow-hidden bg-press ${sizeClasses[size]} ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          className="font-head leading-none text-press-on"
          aria-hidden={alt ? undefined : true}
        >
          {initials}
        </span>
      )}
    </span>
  );
};

export default Avatar;
