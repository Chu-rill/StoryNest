/**
 * Opens the system share sheet, or copies the link where there is none.
 * Returns what happened, so a share is only ever counted once it is real:
 * a reader who closes the sheet has not shared anything.
 */
export type ShareOutcome = "shared" | "copied" | "cancelled";

export const shareStory = async (story: {
  title: string;
  summary?: string;
  url: string;
}): Promise<ShareOutcome> => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: story.title,
        text: story.summary || "",
        url: story.url,
      });
      return "shared";
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return "cancelled";
      }
      throw error;
    }
  }
  await navigator.clipboard.writeText(story.url);
  return "copied";
};

export const SHARE_DONE_MESSAGE: Record<
  Exclude<ShareOutcome, "cancelled">,
  string
> = {
  shared: "Shared",
  copied: "Link copied. Paste it anywhere to share the story.",
};
