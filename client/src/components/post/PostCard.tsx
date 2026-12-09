import React from "react";
import { Link, useLocation } from "react-router-dom";
import { promptLogin } from "../auth/promptLogin";
import { formatDistanceToNow } from "date-fns";
import { Heart } from "lucide-react";
import { Post } from "../../types";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../contexts/AuthContext";
import { likePost, unlikePost, sharePost } from "../../services/postService";
import toast from "react-hot-toast";
import { shareStory, SHARE_DONE_MESSAGE } from "../../utils/shareStory";

interface PostCardProps {
  post: Post;
  onPostUpdate?: (updatedPost: Post) => void;
  /** lead: front-page lead story; row: a story in a list; brief: compact headline entry. */
  variant?: "lead" | "row" | "brief";
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  onPostUpdate,
  variant = "row",
}) => {
  const { isAuthenticated, user } = useAuth();
  const isOwn = !!user?.id && post.author?._id === user.id;
  const [isSharing, setIsSharing] = React.useState(false);

  // Feed responses state the viewer's like directly; other sources only send
  // the likes array, so fall back to looking for the viewer in it.
  const serverLiked = React.useMemo(() => {
    if (!user?.id || !isAuthenticated) return false;
    if (typeof post?.isLiked === "boolean") return post.isLiked;
    if (!post?.likes) return false;

    // Check if likes is an array (new format) or if we have isLiked property (legacy format)
    if (Array.isArray(post.likes)) {
      const found = post.likes.find((like: any) => {
        // Handle different possible formats
        if (typeof like === "string") return like === user.id;
        if (typeof like === "object" && like !== null) {
          return (
            like.id === user.id ||
            like._id === user.id ||
            like.userId === user.id
          );
        }
        return false;
      });
      return !!found;
    }

    return false;
  }, [user?.id, post?.likes, post?.isLiked, isAuthenticated]);

  // Check if user has already shared this post
  const hasShared = React.useMemo(() => {
    if (!user?.id || !isAuthenticated) return false;
    if (typeof post?.hasShared === "boolean") return post.hasShared;
    if (!post?.shares) return false;

    // Only check if shares is an array
    if (Array.isArray(post.shares)) {
      const found = post.shares.find((share: any) => {
        // Handle different possible formats
        if (typeof share === "string") return share === user.id;
        if (typeof share === "object" && share !== null) {
          return (
            share.id === user.id ||
            share._id === user.id ||
            share.userId === user.id
          );
        }
        return false;
      });
      return !!found;
    }

    return false;
  }, [user?.id, post?.shares, post?.hasShared, isAuthenticated]);

  const serverLikesCount =
    post?.likesCount ?? (Array.isArray(post?.likes) ? post.likes.length : 0);

  // Local like state so the heart responds immediately; it re-syncs whenever
  // the post data from the server changes.
  const [like, setLike] = React.useState({
    liked: serverLiked,
    count: serverLikesCount,
  });
  const likePending = React.useRef(false);
  React.useEffect(() => {
    setLike({ liked: serverLiked, count: serverLikesCount });
  }, [serverLiked, serverLikesCount]);
  const isLiked = like.liked;

  const location = useLocation();
  const [popHeart, setPopHeart] = React.useState(false);
  const handleLike = async () => {
    if (!isAuthenticated || !user) {
      promptLogin("like stories", location);
      return;
    }
    // Ignore taps while a request is in flight so rapid clicks can't race.
    if (likePending.current) return;
    likePending.current = true;

    const previous = like;
    const nextLiked = !previous.liked;
    setPopHeart(nextLiked);
    setLike({
      liked: nextLiked,
      count: Math.max(0, previous.count + (nextLiked ? 1 : -1)),
    });

    try {
      const result = nextLiked
        ? await likePost(post.id)
        : await unlikePost(post.id);
      const confirmed = {
        liked: result.isLiked ?? nextLiked,
        count: result.likesCount ?? previous.count + (nextLiked ? 1 : -1),
      };
      setLike(confirmed);
      onPostUpdate?.({
        ...post,
        isLiked: confirmed.liked,
        likesCount: confirmed.count,
      });
    } catch (error) {
      console.error("Failed to update like status:", error);
      setLike(previous);
      toast.error("Couldn’t save that like. Try again.");
    } finally {
      likePending.current = false;
    }
  };

  const handleShare = async () => {
    setIsSharing(true);
    try {
      const outcome = await shareStory({
        title: post.title,
        summary: post.summary,
        url: window.location.origin + "/post/" + post.id,
      });
      if (outcome === "cancelled") return;
      toast.success(SHARE_DONE_MESSAGE[outcome]);

      // Only now that it has happened, count it (once per reader).
      if (isAuthenticated && user && !hasShared) {
        try {
          const updated = await sharePost(post.id);
          onPostUpdate?.({
            ...post,
            shares: updated?.post?.shares || post.shares || [],
            shareCount: updated?.post?.shareCount ?? (post.shareCount || 0) + 1,
            hasShared: true,
          });
        } catch (apiError) {
          // The story was shared; only the tally missed it.
          console.error("Failed to record share:", apiError);
        }
      }
    } catch (error) {
      console.error("Error sharing:", error);
      toast.error("Couldn’t share that story. Try again.");
    } finally {
      setIsSharing(false);
    }
  };

  const likesCount = like.count;
  const postUrl = `/post/${post.id}`;
  const authorUrl = post.author?._id ? `/user/${post.author._id}` : undefined;
  const readMinutes = estimateReadMinutes(post.content);
  const opening =
    variant === "lead" ? openingWords(post.content, post.summary) : "";
  // Lists from older endpoints may omit the date; skip it rather than crash.
  const postedAt =
    post.createdAt && !isNaN(Date.parse(post.createdAt))
      ? new Date(post.createdAt)
      : null;

  // Every item carries its own separator, and one that starts a line is
  // clipped away (see .byline in index.css), so a byline that wraps on a
  // phone never opens a line with a stray "·".
  const byline = (
    <div className="byline font-sans text-meta text-ink-3">
      <p className="byline-row">
        {post.author && authorUrl ? (
          <span className="byline-item">
            <span className="sr-only">By </span>
            <Link
              to={authorUrl}
              className="hit inline-flex items-center gap-1.5 font-semibold text-ink hover:text-press-fg hover:underline"
            >
              {variant !== "brief" && (
                <Avatar
                  src={post.author.profilePicture}
                  fallback={post.author.username}
                  size="xs"
                />
              )}
              {post.author.username}
            </Link>
          </span>
        ) : (
          <span className="byline-item">Unknown writer</span>
        )}
        {isOwn && (
          <span className="byline-item font-label text-folio text-press-fg">
            Yours
          </span>
        )}
        {postedAt && (
          <span className="byline-item">
            <time dateTime={post.createdAt}>
              {formatDistanceToNow(postedAt, { addSuffix: true })}
            </time>
          </span>
        )}
        {variant !== "brief" && readMinutes > 0 && (
          <span className="byline-item hidden sm:inline">
            {readMinutes} min read
          </span>
        )}
        {/* Rows can be liked where the count is printed; the lead has its
            own action line, and responses link to the story's thread. */}
        {variant === "row" && (
          <span className="byline-item">
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={isLiked}
              className={`hit inline-flex items-center gap-1 hover:text-ink ${isLiked ? "text-press-fg hover:text-press-fg" : ""}`}
            >
              <Heart
                size={13}
                aria-hidden="true"
                fill={isLiked ? "currentColor" : "none"}
                strokeWidth={isLiked ? 2.25 : 1.75}
                className={popHeart && isLiked ? "like-pop" : undefined}
                onAnimationEnd={() => setPopHeart(false)}
              />
              {like.count > 0 ? (
                <>
                  <span className="sr-only">Like, </span>
                  <span className="tabular-nums">{like.count}</span>{" "}
                  {like.count === 1 ? "like" : "likes"}
                </>
              ) : (
                "Like"
              )}
            </button>
          </span>
        )}
        {variant === "row" && (post.commentsCount ?? 0) > 0 && (
          <span className="byline-item">
            <Link
              to={`/post/${post.id}#responses`}
              className="hit hover:text-ink hover:underline"
            >
              {post.commentsCount}{" "}
              {post.commentsCount === 1 ? "response" : "responses"}
            </Link>
          </span>
        )}
      </p>
    </div>
  );

  const flag = post.category ? (
    <span className="flag">{post.category}</span>
  ) : null;

  // Compact entry for the "In brief" column
  if (variant === "brief") {
    return (
      <article className="py-4">
        {flag}
        <h3 className={`font-head text-head-sm ${flag ? "mt-2" : ""}`}>
          <Link to={postUrl} className="hover:underline decoration-2">
            {post.title}
          </Link>
        </h3>
        <div className="mt-1.5">{byline}</div>
      </article>
    );
  }

  const responses = post.commentsCount ?? 0;
  const actions = (
    <div className="mt-4 flex flex-wrap items-center gap-x-1 font-sans text-ui text-ink-2">
      <button
        onClick={handleLike}
        aria-pressed={isLiked}
        className={`-ml-2 inline-flex min-h-[44px] items-center gap-1.5 px-2 hover:text-ink ${isLiked ? "text-press-fg" : ""}`}
      >
        <Heart
          size={17}
          aria-hidden="true"
          fill={isLiked ? "currentColor" : "none"}
          strokeWidth={isLiked ? 2.25 : 1.75}
          className={popHeart && isLiked ? "like-pop" : undefined}
          onAnimationEnd={() => setPopHeart(false)}
        />
        <span className="min-w-[2.3em] text-left tabular-nums">
          {likesCount > 0
            ? `${likesCount} ${likesCount === 1 ? "like" : "likes"}`
            : "Like"}
        </span>
      </button>
      <span aria-hidden="true" className="text-ink-3">
        ·
      </span>
      <Link
        to={`${postUrl}#responses`}
        className="inline-flex min-h-[44px] items-center px-2 hover:text-ink hover:underline"
      >
        {responses > 0
          ? `${responses} ${responses === 1 ? "response" : "responses"}`
          : "Respond"}
      </Link>
      <span aria-hidden="true" className="text-ink-3">
        ·
      </span>
      <button
        onClick={handleShare}
        disabled={isSharing}
        className={`inline-flex min-h-[44px] items-center px-2 hover:text-ink hover:underline disabled:opacity-50 ${hasShared ? "text-press-fg" : ""}`}
      >
        Share
      </button>
    </div>
  );

  // The front-page lead
  if (variant === "lead") {
    return (
      <article className="pb-8">
        {post.image && (
          <Link
            to={postUrl}
            tabIndex={-1}
            aria-hidden="true"
            className="mb-5 block overflow-hidden bg-sheet"
          >
            <img
              src={post.image}
              alt=""
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          </Link>
        )}
        {flag}
        <h2 className="mt-3 font-head text-head-lg [text-wrap:balance]">
          <Link
            to={postUrl}
            className="hover:underline decoration-[3px] underline-offset-[6px]"
          >
            {post.title}
          </Link>
        </h2>
        <div className="mt-4">{byline}</div>
        {post.summary && (
          <p className="mt-4 max-w-[40rem] font-serif text-dek text-ink-2">
            {post.summary}
          </p>
        )}
        {!post.image && opening && (
          // Only beside the rail (lg), where an empty column would show.
          <p className="mt-4 hidden max-w-[40rem] font-serif text-summary text-ink lg:block">
            {opening}{" "}
            <Link
              to={postUrl}
              className="whitespace-nowrap font-sans text-ui font-semibold text-press-fg underline underline-offset-2"
            >
              Continue reading
              <span className="sr-only">: {post.title}</span>
            </Link>
          </p>
        )}
        {actions}
      </article>
    );
  }

  // A standard story row
  return (
    <article className="grid gap-5 py-6 sm:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        {flag}
        <h2 className="mt-2.5 font-head text-head-md [text-wrap:balance]">
          <Link
            to={postUrl}
            className="hover:underline decoration-2 underline-offset-4"
          >
            {post.title}
          </Link>
        </h2>
        <div className="mt-2.5">{byline}</div>
        {post.summary && (
          <p className="mt-3 line-clamp-3 max-w-[40rem] font-serif text-summary text-ink-2">
            {post.summary}
          </p>
        )}
      </div>
      {post.image && (
        <Link
          to={postUrl}
          tabIndex={-1}
          aria-hidden="true"
          className="hidden self-start overflow-hidden bg-sheet sm:block"
        >
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-44 object-cover"
          />
        </Link>
      )}
    </article>
  );
};

// Rough reading time from the post body (HTML or Markdown).
function estimateReadMinutes(content?: string): number {
  if (!content) return 0;
  const words = content
    .replace(/<[^>]*>/g, " ")
    .replace(/[#*_`>[\]()!-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return words ? Math.max(1, Math.round(words / 230)) : 0;
}

/**
 * The first lines of a story as plain text, for a lead with no picture.
 * Empty when the story is too short to add anything to its summary.
 */
function openingWords(content?: string, summary?: string, max = 60): string {
  if (!content) return "";
  const words = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // markdown images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // markdown links keep their text
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/(^|\s)[#>*_`~-]+/g, " ")
    .replace(/[*_`~]+/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length < 25) return "";
  const text = words.slice(0, max).join(" ");
  if (summary && text.startsWith(summary.trim().slice(0, 40))) return "";
  return words.length > max ? text.replace(/[.,;:!?]$/, "") + "…" : text;
}

export default PostCard;
