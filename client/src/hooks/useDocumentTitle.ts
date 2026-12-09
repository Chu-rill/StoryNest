import { useEffect } from "react";

export const SITE_TITLE = "StoryNest: stories written by people like you";

/**
 * Names the page in the browser tab and history, and gives RouteEffects
 * something to announce. Pass null while the page is still loading; the
 * site title stays until the real name is known.
 */
export const useDocumentTitle = (title: string | null | undefined) => {
  useEffect(() => {
    document.title = title ? `${title} · StoryNest` : SITE_TITLE;
  }, [title]);
};
