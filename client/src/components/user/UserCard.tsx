import React from "react";
import { Link } from "react-router-dom";
import { UserCheck, UserPlus } from "lucide-react";
import Avatar from "../ui/Avatar";
import LoadingSpinner from "../ui/LoadingSpinner";

export interface User {
  _id: string;
  id?: string;
  username: string;
  email: string;
  bio?: string;
  profilePicture: string;
  profileBackground: string;
  followers: any[];
  following: any[];
  createdAt: string;
}

interface UserCardProps {
  user: User;
  isFollowing: boolean;
  onFollowToggle: (userId: string) => Promise<void>;
  isLoading: boolean;
  currentUserId: string;
}

// One row in a follower or following list, set like the People page.
const UserCard: React.FC<UserCardProps> = ({
  user,
  isFollowing,
  onFollowToggle,
  isLoading,
  currentUserId,
}) => {
  // Follow lists arrive with either id shape depending on the endpoint.
  const id = user._id ?? user.id ?? "";
  const isSelf = id === currentUserId;
  const profileUrl = `/user/${id}`;

  return (
    <li className="flex items-start gap-4 py-5">
      <Link to={profileUrl} tabIndex={-1} aria-hidden="true">
        <Avatar src={user.profilePicture} fallback={user.username} size="lg" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link
          to={profileUrl}
          className="font-head text-head-sm hover:underline"
        >
          {user.username}
        </Link>
        {user.bio && (
          <p className="mt-1 line-clamp-2 font-serif text-summary text-ink-2">
            {user.bio}
          </p>
        )}
      </div>
      {!isSelf && (
        <button
          type="button"
          onClick={() => onFollowToggle(id)}
          disabled={isLoading}
          aria-pressed={isFollowing}
          aria-label={`${isFollowing ? "Unfollow" : "Follow"} ${user.username}`}
          className={`inline-flex min-h-[44px] flex-shrink-0 items-center gap-2 border-2 px-4 font-label text-label disabled:opacity-50 ${
            isFollowing
              ? "border-ink text-ink hover:bg-ink hover:text-paper"
              : "border-press bg-press text-press-on hover:bg-press/90"
          }`}
        >
          {isLoading ? (
            <LoadingSpinner size="sm" color="current" />
          ) : isFollowing ? (
            <UserCheck size={16} aria-hidden="true" />
          ) : (
            <UserPlus size={16} aria-hidden="true" />
          )}
          {isFollowing ? "Following" : "Follow"}
        </button>
      )}
    </li>
  );
};

export default UserCard;
