import React, { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import UserCard from "./UserCard";

interface FollowingPageProps {
  following: any[];
  currentUser: any;
  onBack: () => void;
  ownerName: string;
  isOwnProfile: boolean;
  onFollowToggle: (userId: string) => Promise<void>;
}

const FollowingPage: React.FC<FollowingPageProps> = ({
  following,
  currentUser,
  onBack,
  ownerName,
  isOwnProfile,
  onFollowToggle,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {},
  );
  const filteredFollowing = following.filter(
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
        <h1 className="mt-6 font-head text-head-lg">Following</h1>
        <p className="mt-2 text-meta text-ink-2 tabular-nums">
          {isOwnProfile
            ? `You follow ${following.length} ${following.length === 1 ? "person" : "people"}`
            : `${ownerName} follows ${following.length} ${following.length === 1 ? "person" : "people"}`}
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
            aria-label="Search following"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="field pl-10"
          />
        </div>

        {/* Following List */}
        <div className="mt-4">
          {filteredFollowing.length > 0 ? (
            <ul className="divide-y divide-rule-soft border-t border-rule-soft">
              {filteredFollowing.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isFollowing={true}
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
                  : isOwnProfile
                    ? "You’re not following anyone yet"
                    : `${ownerName} isn’t following anyone yet`}
              </h2>
              {(searchTerm || isOwnProfile) && (
                <p className="mx-auto max-w-md font-serif text-summary text-ink-2">
                  {searchTerm
                    ? "Check the spelling, or search by part of a name."
                    : "Follow writers from the People page to keep up with what they publish."}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FollowingPage;
