import React, { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import UserCard from "./UserCard";

interface FollowersPageProps {
  followers: any[];
  currentUser: any;
  onBack: () => void;
  ownerName: string;
  isOwnProfile: boolean;
  followingList: any[];
  onFollowToggle: (userId: string) => Promise<void>;
}

const FollowersPage: React.FC<FollowersPageProps> = ({
  followers,
  currentUser,
  onBack,
  ownerName,
  isOwnProfile,
  followingList,
  onFollowToggle,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {},
  );

  const filteredFollowers = followers.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.bio && user.bio.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  const handleFollowToggle = async (userId: string) => {
    setLoadingStates((prev) => ({ ...prev, [userId]: true }));
    try {
      await onFollowToggle(userId);
    } finally {
      setLoadingStates((prev) => ({ ...prev, [userId]: false }));
    }
  };

  const isUserFollowing = (userId: string) => {
    return followingList.some((user) => user.id === userId);
  };

  return (
    <div className="mx-auto max-w-3xl pb-8">
      <div>
        <div className="border-b border-rule pb-1">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-label text-folio text-ink-2 hover:text-ink"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {isOwnProfile ? "Your page" : `${ownerName}’s page`}
          </button>
        </div>
        <h1 className="mt-6 font-head text-head-lg">Followers</h1>
        <p className="mt-2 text-meta text-ink-2 tabular-nums">
          {isOwnProfile
            ? `${followers.length} ${followers.length === 1 ? "person follows" : "people follow"} you`
            : `${followers.length} ${followers.length === 1 ? "person follows" : "people follow"} ${ownerName}`}
        </p>

        {/* Search */}
        <div className="relative mt-6">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3"
            size={18}
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search by name or bio"
            aria-label="Search followers"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="field pl-10"
          />
        </div>

        {/* Followers List */}
        <div className="mt-4">
          {filteredFollowers.length > 0 ? (
            <ul className="divide-y divide-rule-soft border-t border-rule-soft">
              {filteredFollowers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isFollowing={isUserFollowing(user.id)}
                  onFollowToggle={handleFollowToggle}
                  isLoading={loadingStates[user.id]}
                  currentUserId={currentUser.id}
                />
              ))}
            </ul>
          ) : (
            <div className="border-t border-rule-soft py-12 text-center">
              <h2 className="mb-2 font-head text-head-sm text-ink">
                {searchTerm
                  ? `Nobody matches “${searchTerm}”`
                  : "No followers yet"}
              </h2>
              <p className="mx-auto max-w-md font-serif text-summary text-ink-2">
                {searchTerm
                  ? "Check the spelling, or search by part of a name."
                  : isOwnProfile
                    ? "When someone follows you, they’ll show up here."
                    : `Nobody follows ${ownerName} yet.`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FollowersPage;
