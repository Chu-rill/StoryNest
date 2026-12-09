import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserById, getUserProfile } from "../../services/authService";
import { getUserPosts } from "../../services/postService";
import { User, Post, UserResponse } from "../../types";
import { useAuth } from "../../contexts/AuthContext";
import UserProfile from "../../components/user/UserProfile";
import PostCard from "../../components/post/PostCard";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
// import toast from "react-hot-toast";

const ProfilePage: React.FC = () => {
  const { userId } = useParams<{ userId?: string }>();
  const { user: currentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userData, setUserData] = useState<User | null>(null);
  useDocumentTitle(
    userData ? (userId ? userData.username : "Your page") : null,
  );
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<"posts" | "about">("posts");

  // Two tabs: either arrow key moves to the other one, as tablists promise.
  const onTabKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? "posts"
        : event.key === "End"
          ? "about"
          : activeTab === "posts"
            ? "about"
            : "posts";
    setActiveTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  useEffect(() => {
    fetchUserData();
  }, [userId, currentUser]);

  const fetchUserData = async () => {
    setIsLoading(true);
    try {
      let userInfo: UserResponse;

      // If userId is provided, fetch that user's data
      // Otherwise, show the current logged-in user's profile
      if (userId) {
        userInfo = await getUserById(userId);
      } else {
        if (!currentUser) {
          throw new Error("User not authenticated");
        }
        userInfo = await getUserProfile();
      }

      setUserData(userInfo.profile);

      // Fetch user's posts - handle "no posts" separately from other errors
      try {
        const userPosts = await getUserPosts(userInfo.profile.id);
        setPosts(Array.isArray(userPosts.posts) ? userPosts.posts : []);
      } catch (postError: any) {
        // Check if it's a "no posts found" error
        if (
          postError?.response?.status === 400 &&
          postError?.response?.data?.message?.includes("No posts found")
        ) {
          // console.log("No posts found for user, setting empty array");
          setPosts([]);
        } else {
          // For other post-related errors, log but don't break the profile display
          console.error("Failed to fetch user posts:", postError);
          setPosts([]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error);
      setError("Couldn’t load this page. Refresh to try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserUpdate = (updatedUser: User) => {
    setUserData(updatedUser);
  };

  const handlePostUpdate = (updatedPost: Post) => {
    setPosts(
      posts.map((post) => (post.id === updatedPost.id ? updatedPost : post)),
    );
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <LoadingSpinner size="xl" text="Loading…" />
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div role="alert" className="bg-danger-tint p-4 text-ink">
          {error || "We couldn’t find that writer"}
          <div className="mt-4">
            <Link to="/" className="text-press-fg hover:underline">
              Back to the front page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser && currentUser.id === userData.id;

  return (
    <div className="mx-auto max-w-4xl pb-8">
      <UserProfile userData={userData} onUpdateUser={handleUserUpdate} />

      {/* Profile tabs */}
      <div className="mt-10 border-b-[3px] border-rule">
        <div
          role="tablist"
          aria-label="Profile sections"
          className="flex gap-6"
        >
          <button
            type="button"
            role="tab"
            id="tab-posts"
            aria-selected={activeTab === "posts"}
            aria-controls="tabpanel-profile"
            tabIndex={activeTab === "posts" ? 0 : -1}
            onClick={() => setActiveTab("posts")}
            onKeyDown={onTabKey}
            className={`-mb-[3px] min-h-[44px] border-b-[3px] font-label text-label ${
              activeTab === "posts"
                ? "border-press text-ink"
                : "border-transparent text-ink-3 hover:text-ink"
            }`}
          >
            Stories
          </button>
          <button
            type="button"
            role="tab"
            id="tab-about"
            aria-selected={activeTab === "about"}
            aria-controls="tabpanel-profile"
            tabIndex={activeTab === "about" ? 0 : -1}
            onClick={() => setActiveTab("about")}
            onKeyDown={onTabKey}
            className={`-mb-[3px] min-h-[44px] border-b-[3px] font-label text-label ${
              activeTab === "about"
                ? "border-press text-ink"
                : "border-transparent text-ink-3 hover:text-ink"
            }`}
          >
            About
          </button>
        </div>
      </div>

      <div
        id="tabpanel-profile"
        role="tabpanel"
        aria-labelledby={activeTab === "posts" ? "tab-posts" : "tab-about"}
        className="mt-6"
      >
        {activeTab === "posts" && (
          <div>
            {posts.length === 0 ? (
              <div className="border-y border-rule-soft py-12 text-center">
                <h2 className="font-head text-head-sm">
                  {isOwnProfile
                    ? "You haven’t published a story yet"
                    : `${userData.username} hasn’t published a story yet`}
                </h2>
                {isOwnProfile && (
                  <>
                    <p className="mx-auto mt-2 max-w-md font-serif text-summary text-ink-2">
                      It will show here, and on the front page, as soon as you
                      publish it.
                    </p>
                    {/* A link styled as a button: nesting a button in a link is invalid */}
                    <Link
                      to="/create-post"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-press px-5 font-label text-label text-press-on hover:bg-press/90 mt-6"
                    >
                      Write your first story
                    </Link>
                  </>
                )}
              </div>
            ) : (
              <>
                {isOwnProfile && (
                  <div className="mb-6">
                    <Link
                      to="/create-post"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-press px-5 font-label text-label text-press-on hover:bg-press/90"
                    >
                      Write a story
                    </Link>
                  </div>
                )}
                <div className="divide-y divide-rule-soft">
                  {posts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onPostUpdate={handlePostUpdate}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "about" && (
          <div className="max-w-3xl">
            <dl className="divide-y divide-rule-soft border-y border-rule-soft">
              <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-label text-label text-ink-3">Bio</dt>
                <dd className="font-serif text-summary text-ink-2">
                  {userData.bio ||
                    (isOwnProfile
                      ? "You haven’t written a bio yet."
                      : `${userData.username} hasn’t written a bio yet.`)}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-label text-label text-ink-3">
                  Member since
                </dt>
                <dd className="text-ui text-ink-2">
                  {new Date(userData.createdAt).toLocaleDateString(undefined, {
                    month: "long",
                    year: "numeric",
                  })}
                </dd>
              </div>
            </dl>
            {isOwnProfile && (
              <Link
                to="/profile/edit"
                className="inline-flex min-h-[44px] items-center gap-2 border-2 border-ink px-5 font-label text-label text-ink hover:bg-ink hover:text-paper mt-6"
              >
                Edit your page
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
