import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import toast from "react-hot-toast";
import { LOGIN_PROMPT_ID } from "../auth/promptLogin";

/**
 * What a full page load gives for free and a client-side route change does
 * not: start at the top of the new page, move keyboard focus off the link
 * that just disappeared, and tell screen-reader users where they landed.
 */
const RouteEffects: React.FC = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const [announcement, setAnnouncement] = useState("");
  const isFirstRender = useRef(true);
  // Read, not watched: a query change (a feed section, sort or page) is not
  // a new page, even when it switches between adding and replacing history.
  const navigationTypeRef = useRef(navigationType);
  navigationTypeRef.current = navigationType;

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // A log-in prompt belongs to the page it was raised on.
    toast.dismiss(LOGIN_PROMPT_ID);

    // Back and forward keep the browser's own scroll position.
    if (navigationTypeRef.current !== "POP" && !hash) window.scrollTo(0, 0);

    const main = document.getElementById("main");
    main?.focus({ preventScroll: true });

    // Pages set their title in an effect, sometimes after data arrives;
    // wait a beat so the announcement names the page, not the last one.
    const timer = window.setTimeout(() => {
      setAnnouncement(document.title.replace(/ · StoryNest$/, ""));
    }, 400);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <p aria-live="polite" aria-atomic="true" className="sr-only">
      {announcement}
    </p>
  );
};

export default RouteEffects;
