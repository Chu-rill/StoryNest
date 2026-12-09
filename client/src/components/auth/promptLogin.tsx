import { Link, type Location } from "react-router-dom";
import toast from "react-hot-toast";
import { X } from "lucide-react";

export const LOGIN_PROMPT_ID = "login-prompt";

/**
 * Tells a logged-out reader that an action needs an account, and gives both
 * ways in. Both links return the reader to `from` once they are logged in.
 *
 * It stays until the reader closes it or leaves the page (RouteEffects
 * dismisses it), so nobody loses the only links for that action to a timer.
 * Keyboard focus moves onto it, so a keyboard or screen-reader user lands on
 * the links instead of hunting for a toast at the end of the page.
 * One prompt at a time: repeated taps replace it rather than stacking.
 */
export const promptLogin = (action: string, from: Location) => {
  toast(
    (t) => (
      <span className="flex items-start gap-3" data-login-prompt>
        <span>
          <Link
            to="/login"
            state={{ from }}
            onClick={() => toast.dismiss(t.id)}
            className="font-semibold text-press-fg underline underline-offset-2"
          >
            Log in
          </Link>{" "}
          or{" "}
          <Link
            to="/register"
            state={{ from }}
            onClick={() => toast.dismiss(t.id)}
            className="font-semibold text-press-fg underline underline-offset-2"
          >
            create an account
          </Link>{" "}
          to {action}.
        </span>
        <button
          type="button"
          onClick={() => toast.dismiss(t.id)}
          aria-label="Close"
          className="-my-2 -mr-2 inline-flex h-11 w-11 flex-shrink-0 items-center justify-center text-ink-3 hover:text-ink"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </span>
    ),
    { id: LOGIN_PROMPT_ID, duration: Infinity },
  );
  // After the toast renders, put focus on its first link.
  window.requestAnimationFrame(() =>
    window.requestAnimationFrame(() =>
      document
        .querySelector<HTMLElement>("[data-login-prompt] a")
        ?.focus({ preventScroll: true }),
    ),
  );
};
