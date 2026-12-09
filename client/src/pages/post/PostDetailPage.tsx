import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { promptLogin } from "../../components/auth/promptLogin";
import {
  getPostById,
  likePost,
  unlikePost,
  sharePost,
  deletePost,
} from "../../services/postService";
import { Post } from "../../types";
import { useAuth } from "../../contexts/AuthContext";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import CommentSection from "../../components/post/CommentSection";
import MarkdownRenderer from "../../components/post/MarkdownRenderer";
import DOMPurify from "dompurify";
import { PageLoader } from "../../components/ui/LoadingSpinner";
import { formatDistanceToNow, isValid, parseISO } from "date-fns";
import { Heart, Share2, Edit, Trash2, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { shareStory, SHARE_DONE_MESSAGE } from "../../utils/shareStory";
import Modal from "../../components/ui/Modal";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const PostDetailPage: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<Post | null>(null);
  useDocumentTitle(post?.title);
  const location = useLocation();
  const { hash } = location;

  const [isLoading, setIsLoading] = useState(true);

  // The story arrives after the browser has looked for #responses, so jump
  // to the anchor once the article (not the skeleton) is on the page.
  useEffect(() => {
    if (!post || isLoading || !hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [post, isLoading, hash]);
  const [error, setError] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (postId) {
      fetchPost(postId);
    }
  }, [postId]);

  const fetchPost = async (id: string) => {
    setIsLoading(true);
    try {
      const fetchedPost = await getPostById(id);
      // Ensure the post has the required properties with defaults
      const processedPost = {
        ...fetchedPost.post,
        likes: fetchedPost.post.likes || [],
        tags: fetchedPost.post.tags || [],
        shares: fetchedPost.post.shares || [], // Add shares array
        shareCount: fetchedPost.post.shareCount || 0, // Add share count
      };

      setPost(processedPost);
    } catch (error) {
      console.error("Failed to fetch post:", error);
      setError("Couldn’t load this story");
    } finally {
      setIsLoading(false);
    }
  };

  // More robust isLiked check using useMemo (similar to UserProfile)
  const isLiked = React.useMemo(() => {
    if (!user?.id || !isAuthenticated || !post?.likes) return false;

    const found = post.likes.find((like: any) => {
      // Handle different possible formats
      if (typeof like === "string") return like === user.id;
      if (typeof like === "object" && like !== null) {
        return (
          like.id === user.id || like._id === user.id || like.userId === user.id
        );
      }
      return false;
    });

    return !!found;
  }, [user?.id, post?.likes, isAuthenticated]);

  // Check if user has already shared this post
  const hasShared = React.useMemo(() => {
    if (!user?.id || !isAuthenticated || !post?.shares) return false;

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
  }, [user?.id, post?.shares, isAuthenticated]);

  const [popHeart, setPopHeart] = useState(false);
  const handleLike = async () => {
    if (!post || !isAuthenticated || !user) {
      promptLogin("like stories", location);
      return;
    }

    try {
      if (isLiked) {
        await unlikePost(post.id);
      } else {
        await likePost(post.id);
        setPopHeart(true);
      }

      // Update the local likes array to match the server change
      const newLikes = isLiked
        ? post.likes.filter((like: any) => {
            if (typeof like === "string") return like !== user.id;
            if (typeof like === "object" && like !== null) {
              return (
                like.id !== user.id &&
                like._id !== user.id &&
                like.userId !== user.id
              );
            }
            return true;
          })
        : [...post.likes, { id: user.id, userId: user.id }];

      setPost({ ...post, likes: newLikes });
    } catch (error) {
      console.error("Failed to update like status:", error);
      toast.error("Couldn’t save that like. Try again.");
    }
  };

  const handleShare = async () => {
    if (!post) return;
    setIsSharing(true);
    try {
      const outcome = await shareStory({
        title: post.title || "A story on StoryNest",
        summary: post.summary,
        // the story itself, without any #responses anchor in the address
        url: window.location.origin + "/post/" + post.id,
      });
      if (outcome === "cancelled") return;
      toast.success(SHARE_DONE_MESSAGE[outcome]);

      // Only now that it has happened, count it (once per reader).
      if (isAuthenticated && user && !hasShared) {
        try {
          const updated = await sharePost(post.id);
          setPost({
            ...post,
            shares: updated?.post?.shares || post.shares || [],
            shareCount: updated?.post?.shareCount ?? (post.shareCount || 0) + 1,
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

  const handleDelete = () => {
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!post) {
      toast.error("That story isn’t here any more");
      return;
    }

    try {
      // API call to delete the post would go here
      await deletePost(post.id);

      setIsDeleteModalOpen(false);
      toast.success("Story deleted");
      navigate("/");
    } catch (error) {
      toast.error("Couldn’t delete the story. Try again.");
    }
  };

  // Helper function to safely format date
  const formatDate = (dateString: string | Date | null | undefined) => {
    if (!dateString) return null;

    try {
      let date: Date;

      if (typeof dateString === "string") {
        // Try parsing as ISO string first
        date = parseISO(dateString);

        // If that fails, try creating a new Date
        if (!isValid(date)) {
          date = new Date(dateString);
        }
      } else {
        date = new Date(dateString);
      }

      // Check if the date is valid
      if (!isValid(date)) {
        console.error("Invalid date:", dateString);
        return null;
      }

      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      console.error("Error formatting date:", error, dateString);
      return null;
    }
  };

  // Helper function to check if post was edited
  const isPostEdited = () => {
    if (!post?.createdAt || !post?.updatedAt) return false;

    // Parse both dates and compare
    const createdDate = new Date(post.createdAt);
    const updatedDate = new Date(post.updatedAt);

    // Check if both dates are valid
    if (!isValid(createdDate) || !isValid(updatedDate)) return false;

    // Compare timestamps (allow for small differences due to server processing)
    return Math.abs(updatedDate.getTime() - createdDate.getTime()) > 1000; // 1 second threshold
  };

  // Helper function to get likes count safely
  const getLikesCount = (): number => {
    if (!post?.likes) return 0;
    return Array.isArray(post.likes) ? post.likes.length : 0;
  };

  const getAuthorId = (author: any) => author?.id || author?._id;
  const getUserId = (user: any) => user?.id || user?._id;

  const isAuthor =
    post && user && post.author && getAuthorId(post.author) === getUserId(user);

  if (isLoading) {
    return <PageLoader text="Loading the story…" />;
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-[42rem] py-16 text-center">
        <h1 className="font-head text-head-md">
          {error || "This story isn’t here any more"}
        </h1>
        <p className="mt-3 font-serif text-lede text-ink-2">
          {error
            ? "Check your connection, then refresh the page to try again."
            : "It may have been taken down by its writer, or the link is mistyped."}
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex min-h-[44px] items-center gap-2 bg-press px-5 font-label text-meta text-press-on hover:bg-press/90"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to the front page
        </Link>
      </div>
    );
  }

  const formattedDate = formatDate(post.createdAt);
  const likesCount = getLikesCount();

  return (
    <div className="mx-auto max-w-[46rem] pb-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center justify-between gap-4 border-b border-rule pb-2 font-label text-folio text-ink-2"
      >
        <Link
          to="/"
          className="inline-flex min-h-[32px] items-center gap-1 hover:text-press-fg"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Front page
        </Link>
        {post.category && <span>{post.category}</span>}
      </nav>

      <article className="pt-8">
        <header>
          {post.category && <span className="flag">{post.category}</span>}
          <h1 className="mt-3 font-head text-head-lg [text-wrap:balance]">
            {post.title}
          </h1>
          {post.summary && (
            <p className="mt-4 font-serif text-dek text-ink-2">
              {post.summary}
            </p>
          )}

          <div className="mt-6 flex items-center gap-3 border-y border-rule py-3">
            {post.author && (
              <>
                <Link
                  to={`/user/${post.author._id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Avatar
                    src={post.author.profilePicture}
                    fallback={post.author.username}
                    size="md"
                  />
                </Link>
                <div className="min-w-0 flex-1 font-sans text-ui">
                  <p>
                    <span className="text-ink-3">By </span>
                    <Link
                      to={`/user/${post.author._id}`}
                      className="font-semibold text-ink hover:text-press-fg hover:underline"
                    >
                      {post.author.username}
                    </Link>
                  </p>
                  <p className="text-meta text-ink-3">
                    <time dateTime={post.createdAt}>
                      {formattedDate || "Recently"}
                    </time>
                    {isPostEdited() && <span> · edited</span>}
                  </p>
                </div>
              </>
            )}
          </div>
        </header>

        {post.image && (
          <figure className="mt-8">
            <img
              src={post.image}
              alt=""
              className="aspect-[16/9] w-full bg-sheet object-cover"
            />
          </figure>
        )}

        <div className="mt-8">
          {post.format === "markdown" ? (
            <MarkdownRenderer content={post.content} />
          ) : (
            <div
              className="prose max-w-none"
              // Stories saved before the server cleaned HTML are still raw, so
              // clean again here before anything reaches the page.
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(post.content, {
                  FORBID_TAGS: ["style", "form", "input"],
                }),
              }}
            />
          )}
        </div>

        {post.tags && post.tags.length > 0 && (
          <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-x-4 gap-y-1">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link
                  to={`/tag/${encodeURIComponent(tag)}`}
                  className="inline-flex min-h-[36px] items-center font-sans text-ui font-semibold text-press-fg hover:underline"
                >
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y-[3px] border-rule py-3">
          <div className="flex items-center gap-2 font-sans text-ui text-ink-2">
            <button
              onClick={handleLike}
              aria-pressed={isLiked}
              className={`-ml-2 inline-flex min-h-[44px] items-center gap-2 px-2 hover:text-ink ${isLiked ? "text-press-fg" : ""}`}
            >
              <Heart
                size={20}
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
            <button
              onClick={handleShare}
              disabled={isSharing}
              className={`inline-flex min-h-[44px] items-center gap-2 px-2 hover:text-ink disabled:opacity-60 ${hasShared ? "text-press-fg" : ""}`}
            >
              <Share2
                size={20}
                aria-hidden="true"
                strokeWidth={hasShared ? 2.25 : 1.75}
              />
              <span className="tabular-nums">
                {isSharing ? "Sharing…" : "Share"}
              </span>
            </button>
          </div>

          {isAuthor && (
            <div className="flex items-center gap-2">
              <Link
                to={`/edit-post/${post.id}`}
                className="inline-flex min-h-[40px] items-center gap-2 border-2 border-ink px-3 font-label text-label text-ink hover:bg-ink hover:text-paper"
              >
                <Edit size={16} aria-hidden="true" />
                Edit
              </Link>
            </div>
          )}
        </footer>

        {isAuthor && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border border-rule-soft px-4 py-3">
            <p className="text-ui text-ink-3">
              Deleting removes the story and its responses for good.
            </p>
            <Button
              variant="danger"
              size="sm"
              icon={<Trash2 size={16} />}
              onClick={handleDelete}
            >
              Delete story
            </Button>
          </div>
        )}
      </article>

      <CommentSection postId={post.id} />

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete this story?"
      >
        <p className="mb-6 font-serif text-lede text-ink-2">
          “{post.title}” will be gone for good, along with its likes and
          responses. This can’t be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
            Keep it
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete story
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default PostDetailPage;
