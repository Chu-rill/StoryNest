import type { Location } from "react-router-dom";

/** Where a logged-out reader who wants to write is sent, and with what. */
export const WRITE_PATH = "/create-post";
export const writeSignupState = { from: { pathname: WRITE_PATH } };

/** True when an auth page was reached on the way to writing a story. */
export const isOnTheWayToWrite = (location: Location) =>
  (location.state as { from?: { pathname?: string } } | null)?.from
    ?.pathname === WRITE_PATH;
