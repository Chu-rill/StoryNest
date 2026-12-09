import { Link, useLocation } from "react-router-dom";
import { promptLogin } from "../auth/promptLogin";
import React, { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { Trash2 } from "lucide-react";
import { Comment } from "../../types";
import {
  getComments,
  addComment,
  deleteComment,
} from "../../services/postService";
import { useAuth } from "../../contexts/AuthContext";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import TextArea from "../ui/TextArea";
import toast from "react-hot-toast";

interface CommentSectionProps {
  postId: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const fetchedComments = await getComments(postId);
        setComments(fetchedComments.comments);
      } catch (error) {
        console.error("Failed to fetch comments:", error);
      }
    };

    fetchComments();
  }, [postId]);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      promptLogin("write a response", location);
      return;
    }

    if (!newComment.trim()) {
      toast.error("Write something before posting");
      return;
    }

    setIsLoading(true);
    try {
      await addComment(postId, newComment);

      // Refetch all comments instead of relying on the returned comment
      const fetchedComments = await getComments(postId);
      setComments(fetchedComments.comments);

      setNewComment("");
      toast.success("Response posted");
    } catch (error) {
      console.error("Comment error:", error);
      toast.error("Couldn’t post your response. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await deleteComment(postId, commentId);
      setComments(comments.filter((comment) => comment.id !== commentId));
      toast.success("Response deleted");
    } catch (error) {
      toast.error("Couldn’t delete that response. Try again.");
    }
  };

  return (
    <section
      id="responses"
      aria-labelledby="responses-heading"
      className="mt-12 scroll-mt-6"
    >
      <h2
        id="responses-heading"
        className="border-b-[3px] border-rule pb-1.5 font-head text-head-sm uppercase"
      >
        Responses
      </h2>

      {isAuthenticated ? (
        <form onSubmit={handleSubmitComment} className="mt-5">
          <TextArea
            label="Write a response"
            placeholder="What did this story make you think of?"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="font-serif text-summary"
            fullWidth
          />
          <div className="-mt-2 flex justify-end">
            <Button
              type="submit"
              disabled={isLoading || !newComment.trim()}
              isLoading={isLoading}
            >
              Post response
            </Button>
          </div>
        </form>
      ) : (
        <p className="mt-5 border border-rule-soft bg-sheet px-4 py-3 text-ink-2">
          <Link
            to="/login"
            state={{ from: location }}
            className="font-semibold text-press-fg underline"
          >
            Log in
          </Link>{" "}
          or{" "}
          <Link
            to="/register"
            state={{ from: location }}
            className="font-semibold text-press-fg underline"
          >
            create an account
          </Link>{" "}
          to write a response.
        </p>
      )}

      {comments.length > 0 ? (
        <ol className="mt-6 divide-y divide-rule-soft">
          {comments.map((comment) => (
            <li key={comment.id} className="py-5">
              <p className="whitespace-pre-line font-serif text-summary text-ink">
                {comment.text}
              </p>
              <div className="mt-3 flex items-center gap-2 font-sans text-meta text-ink-3">
                <Avatar
                  src={comment.author.profilePicture}
                  fallback={comment.author.username}
                  size="xs"
                />
                <span className="font-semibold text-ink">
                  {comment.author.username}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={comment.createdAt}>
                  {formatDistanceToNow(new Date(comment.createdAt), {
                    addSuffix: true,
                  })}
                </time>
                {user && comment.author.id === user.id && (
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 px-2 text-ink-3 hover:text-danger"
                    aria-label="Delete your response"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span className="font-label text-folio">Delete</span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 font-serif text-lede italic text-ink-3">
          No responses yet. Yours could be the first.
        </p>
      )}
    </section>
  );
};

export default CommentSection;
