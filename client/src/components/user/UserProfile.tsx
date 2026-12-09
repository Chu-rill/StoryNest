import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { promptLogin } from "../auth/promptLogin";
import { User } from "../../types";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { useAuth } from "../../contexts/AuthContext";
import { followUser, unfollowUser } from "../../services/authService";
import toast from "react-hot-toast";
import { UserPlus, UserMinus, Calendar } from "lucide-react";
import FollowersPage from "./Followers";
import FollowingPage from "./Following";

interface UserProfileProps {
  userData: User;
  onUpdateUser?: (updatedUser: User) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({
  userData,
  onUpdateUser,
}) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentUserData, setCurrentUserData] = useState(userData);
  const [currentView, setCurrentView] = useState<
    "profile" | "followers" | "following"
  >("profile");

  // Update local state when userData prop changes
  useEffect(() => {
    setCurrentUserData(userData);
  }, [userData]);

  const isOwnProfile = user?.id === currentUserData.id;

  // Safe check for followers array - provide fallback empty array
  const followers = currentUserData.followers || [];
  const following = currentUserData.following || [];

  // More robust following check
  const isFollowing = React.useMemo(() => {
    if (!user?.id || !isAuthenticated) return false;

    const found = followers.find((follower) => {
      // Handle different possible formats
      if (typeof follower === "string") return follower === user.id;
      if (typeof follower === "object" && follower !== null) {
        return follower.id === user.id || follower._id === user.id;
      }
      return false;
    });

    return !!found;
  }, [user?.id, followers, isAuthenticated]);

  const handleFollowToggle = async (targetUserId?: string) => {
    const userIdToToggle = targetUserId || currentUserData.id;

    if (!isAuthenticated || !user?.id) {
      promptLogin("follow people", location);
      return;
    }

    if (user.id === userIdToToggle) {
      toast.error("You can’t follow yourself");
      return;
    }

    if (isLoading) return;

    setIsLoading(true);

    try {
      let updatedUser;

      // Check if we're following the target user
      const isCurrentlyFollowing = targetUserId
        ? user.following?.some((followedUser: any) => {
            if (typeof followedUser === "string")
              return followedUser === targetUserId;
            if (typeof followedUser === "object" && followedUser !== null) {
              return (
                followedUser.id === targetUserId ||
                followedUser._id === targetUserId
              );
            }
            return false;
          })
        : isFollowing;

      if (isCurrentlyFollowing) {
        updatedUser = await unfollowUser(userIdToToggle);
      } else {
        updatedUser = await followUser(userIdToToggle);
      }

      // If we're updating the main profile user
      if (!targetUserId || targetUserId === currentUserData.id) {
        if (updatedUser && updatedUser.id) {
          setCurrentUserData(updatedUser);
          if (onUpdateUser) {
            onUpdateUser(updatedUser);
          }
        } else {
          // Fallback: manually update the followers array
          const newFollowers = isCurrentlyFollowing
            ? followers.filter((f) => (f.id || f._id || f) !== user.id)
            : [
                ...followers,
                {
                  id: user.id,
                  username: user.username,
                  profilePicture: user.profilePicture,
                  bio: user.bio,
                },
              ];

          const updatedUserData = {
            ...currentUserData,
            followers: newFollowers,
          };

          setCurrentUserData(updatedUserData);
          if (onUpdateUser) {
            onUpdateUser(updatedUserData);
          }
        }
      }

      const username = targetUserId
        ? followers.find((f) => f.id === targetUserId)?.username || "them"
        : currentUserData.username;

      toast.success(
        isCurrentlyFollowing
          ? `Unfollowed ${username}`
          : `Now following ${username}`,
      );
    } catch (error) {
      console.error("Follow/unfollow error:", error);
      toast.error("Couldn’t update that follow. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageError = () => {
    console.log(
      "Background image failed to load:",
      currentUserData.profileBackground,
    );
    setImageError(true);
  };

  // Function to clean up database values that might have quotes
  const cleanUrl = (url: string) => {
    if (!url) return url;
    // Remove surrounding quotes if they exist
    return url.replace(/^["']|["']$/g, "").trim();
  };

  // Clean the background URL and check if it's valid
  const cleanedBackgroundUrl = cleanUrl(currentUserData.profileBackground);
  const hasValidBackground =
    cleanedBackgroundUrl &&
    cleanedBackgroundUrl !== "" &&
    cleanedBackgroundUrl !== "null" &&
    cleanedBackgroundUrl !== "undefined";

  // Handle back navigation
  const handleBack = () => {
    setCurrentView("profile");
  };

  // Get current user's following list for the followers page
  const getCurrentUserFollowing = () => {
    return user?.following || [];
  };

  // Render based on current view
  if (currentView === "followers") {
    return (
      <FollowersPage
        followers={followers}
        ownerName={currentUserData.username}
        isOwnProfile={isOwnProfile}
        currentUser={user}
        onBack={handleBack}
        followingList={getCurrentUserFollowing()}
        onFollowToggle={handleFollowToggle}
      />
    );
  }
  // console.log("following in UserProfile:", currentUserData);
  if (currentView === "following") {
    return (
      <FollowingPage
        following={following}
        ownerName={currentUserData.username}
        isOwnProfile={isOwnProfile}
        currentUser={user}
        onBack={handleBack}
        onFollowToggle={handleFollowToggle}
      />
    );
  }

  const joined =
    currentUserData.createdAt &&
    !isNaN(new Date(currentUserData.createdAt).getTime())
      ? new Date(currentUserData.createdAt).toLocaleDateString(undefined, {
          month: "long",
          year: "numeric",
        })
      : null;

  // A contributor's page: their picture, name and note, set like a columnist's header.
  return (
    <header>
      {hasValidBackground && !imageError && (
        <img
          src={cleanedBackgroundUrl}
          alt=""
          className="mb-6 aspect-[4/1] w-full bg-sheet object-cover"
          onError={handleImageError}
        />
      )}

      <hr className="border-rule" />

      <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-start">
        <Avatar
          src={cleanUrl(currentUserData.profilePicture)}
          fallback={currentUserData.username}
          size="xl"
        />

        <div className="min-w-0 flex-1">
          <h1 className="font-head text-head-lg">{currentUserData.username}</h1>
          {currentUserData.bio && (
            <p className="mt-2 max-w-2xl whitespace-pre-wrap font-serif text-lede text-ink-2">
              {currentUserData.bio}
            </p>
          )}
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-ui text-ink-3">
            <button
              onClick={() => setCurrentView("followers")}
              className="min-h-[36px] hover:text-press-fg hover:underline"
            >
              <span className="font-semibold text-ink tabular-nums">
                {followers.length?.toLocaleString() || 0}
              </span>{" "}
              {followers.length === 1 ? "follower" : "followers"}
            </button>
            <button
              onClick={() => setCurrentView("following")}
              className="min-h-[36px] hover:text-press-fg hover:underline"
            >
              <span className="font-semibold text-ink tabular-nums">
                {following.length?.toLocaleString() || 0}
              </span>{" "}
              following
            </button>
            {joined && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                Writing here since {joined}
              </span>
            )}
          </p>
        </div>

        <div className="flex-shrink-0">
          {isOwnProfile ? (
            <Link
              to="/profile/edit"
              className="inline-flex min-h-[44px] items-center border-2 border-ink px-4 font-label text-label text-ink hover:bg-ink hover:text-paper"
            >
              Edit your page
            </Link>
          ) : (
            <Button
              onClick={() => handleFollowToggle()}
              variant={isFollowing ? "outline" : "primary"}
              isLoading={isLoading}
              icon={
                isFollowing ? <UserMinus size={16} /> : <UserPlus size={16} />
              }
            >
              {isFollowing ? "Unfollow" : "Follow"}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default UserProfile;
