import React, { useState, useEffect } from "react";
import { Search, UserCheck, UserPlus, TrendingUp } from "lucide-react";
import { getAllUsers } from "../../services/authService";
import { AllUsersResponse, User, UserMod } from "../../types/index";
import { useAuth } from "../../contexts/AuthContext";
import { followUser, unfollowUser } from "../../services/authService";
import Avatar from "../../components/ui/Avatar";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const getUserFollowing = async () => {
  // Replace with actual API call
  return [];
};

const UsersPage: React.FC = () => {
  useDocumentTitle("People");
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserMod[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "popular">("newest");
  const [showFollowingOnly, setShowFollowingOnly] = useState(false);
  const [followingList, setFollowingList] = useState<string[]>([]);
  const [followingLoading, setFollowingLoading] = useState<{
    [key: string]: boolean;
  }>({});

  useEffect(() => {
    fetchUsers();
    if (currentUser) {
      fetchFollowing();
    }
  }, [currentPage, sortBy, searchQuery, showFollowingOnly, currentUser]);

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response: AllUsersResponse = await getAllUsers();

      if (response.status === "success" && response.users) {
        let filteredUsers = response.users;

        // Apply search filter
        if (searchQuery.trim()) {
          filteredUsers = filteredUsers.filter(
            (user) =>
              user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
              (user.bio &&
                user.bio.toLowerCase().includes(searchQuery.toLowerCase())),
          );
        }

        // Apply following filter
        if (showFollowingOnly) {
          filteredUsers = filteredUsers.filter((user) =>
            followingList.includes(user._id || user._id),
          );
        }

        // Apply sorting
        if (sortBy === "newest") {
          filteredUsers.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
        } else if (sortBy === "popular") {
          filteredUsers.sort(
            (a, b) => (b.followers?.length || 0) - (a.followers?.length || 0),
          );
        }

        setUsers(filteredUsers);

        // Calculate pagination (assuming 9 users per page)
        const usersPerPage = 9;
        setTotalPages(Math.ceil(filteredUsers.length / usersPerPage));

        // Paginate results
        const startIndex = (currentPage - 1) * usersPerPage;
        const paginatedUsers = filteredUsers.slice(
          startIndex,
          startIndex + usersPerPage,
        );
        setUsers(paginatedUsers);
      } else {
        setError("Couldn’t load people. Refresh the page to try again.");
      }
    } catch (error: any) {
      console.error("Failed to fetch users:", error);
      setError("Couldn’t load people. Refresh the page to try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFollowing = async () => {
    try {
      const following = await getUserFollowing();
      setFollowingList(following.map((user: any) => user.id || user.id));
    } catch (error) {
      console.error("Failed to fetch following list:", error);
    }
  };

  const handleFollowToggle = async (userId: string) => {
    if (!currentUser) return;

    setFollowingLoading((prev) => ({ ...prev, [userId]: true }));

    try {
      const isCurrentlyFollowing = followingList.includes(userId);

      if (isCurrentlyFollowing) {
        await unfollowUser(userId);
        setFollowingList((prev) => prev.filter((id) => id !== userId));
      } else {
        await followUser(userId);
        setFollowingList((prev) => [...prev, userId]);
      }
    } catch (error) {
      console.error("Failed to toggle follow:", error);
    } finally {
      setFollowingLoading((prev) => ({ ...prev, [userId]: false }));
    }
  };

  const handleSearchSubmit = (e?: any) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    fetchUsers();
  };

  const handleSortChange = (newSortBy: "newest" | "popular") => {
    if (sortBy !== newSortBy) {
      setSortBy(newSortBy);
      setCurrentPage(1);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-head text-head-lg">People</h1>
            <p className="mt-2 font-serif text-lede text-ink-2">
              The writers and readers who make StoryNest. Follow someone to keep
              up with what they write.
            </p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="mt-6 border-y-[3px] border-rule py-4">
          <div className="mb-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  placeholder="Search by name or bio"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearchSubmit(e)}
                  aria-label="Search people"
                  className="field pl-10"
                />
              </div>
              <button
                onClick={handleSearchSubmit}
                className="min-h-[44px] bg-press px-5 font-label text-meta text-press-on hover:bg-press/90"
              >
                Search
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Sort options */}
            <div className="flex items-center space-x-2">
              <span className="font-label text-folio text-ink-3">Sort</span>
              <button
                onClick={() => handleSortChange("newest")}
                className={`px-3 py-1  text-sm font-medium transition-colors ${
                  sortBy === "newest"
                    ? "bg-press text-press-on"
                    : "text-ink-2 hover:bg-sheet"
                }`}
              >
                Newest
              </button>
              <button
                onClick={() => handleSortChange("popular")}
                className={`px-3 py-1  text-sm font-medium transition-colors flex items-center space-x-1 ${
                  sortBy === "popular"
                    ? "bg-press text-press-on"
                    : "text-ink-2 hover:bg-sheet"
                }`}
              >
                <TrendingUp size={14} />
                <span>Popular</span>
              </button>
            </div>

            {/* Following filter */}
            {currentUser && (
              <button
                onClick={() => {
                  setShowFollowingOnly(!showFollowingOnly);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1  text-sm font-medium transition-colors flex items-center space-x-1 ${
                  showFollowingOnly
                    ? "bg-press text-press-on"
                    : "text-ink-2 hover:bg-sheet"
                }`}
              >
                <UserCheck size={14} />
                <span>Following only</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Users Grid */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-press-fg"></div>
        </div>
      ) : error ? (
        <div role="alert" className="bg-danger-tint p-4 text-ink">
          {error}
        </div>
      ) : users.length === 0 ? (
        <div className="border-y border-rule-soft py-12 text-center">
          <h2 className="font-head text-head-sm">
            {searchQuery.trim()
              ? `Nobody matches “${searchQuery.trim()}”`
              : showFollowingOnly
                ? "You’re not following anyone yet"
                : "No one has joined yet"}
          </h2>
          <p className="mx-auto mt-2 max-w-md font-serif text-summary text-ink-2">
            {searchQuery.trim()
              ? "Check the spelling, or search by part of a name."
              : showFollowingOnly
                ? "Turn off “Following only” to see everyone on StoryNest."
                : "Writers and readers will show up here as they sign up."}
          </p>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-rule-soft">
            {users.map((person) => {
              const id = person._id;
              const following = followingList.includes(id);
              const busy = followingLoading[id] || false;
              const followers = person.followers?.length || 0;
              return (
                <li key={id} className="flex items-start gap-4 py-5">
                  <Link to={`/user/${id}`} tabIndex={-1} aria-hidden="true">
                    <Avatar
                      src={person.profilePicture}
                      fallback={person.username}
                      size="lg"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/user/${id}`}
                      className="font-head text-head-sm hover:underline"
                    >
                      {person.username}
                    </Link>
                    {person.bio && (
                      <p className="mt-1 line-clamp-2 max-w-2xl font-serif text-summary text-ink-2">
                        {person.bio}
                      </p>
                    )}
                    <p className="mt-1.5 font-sans text-meta text-ink-3 tabular-nums">
                      {followers} {followers === 1 ? "follower" : "followers"} ·{" "}
                      {person.following?.length || 0} following · joined{" "}
                      {new Date(person.createdAt).toLocaleDateString(
                        undefined,
                        { month: "long", year: "numeric" },
                      )}
                    </p>
                  </div>
                  {currentUser && id !== currentUser.id && (
                    <button
                      onClick={() => handleFollowToggle(id)}
                      disabled={busy}
                      aria-pressed={following}
                      aria-label={`${following ? "Unfollow" : "Follow"} ${person.username}`}
                      className={`inline-flex min-h-[44px] flex-shrink-0 items-center gap-2 border-2 px-4 font-label text-label disabled:opacity-50 ${
                        following
                          ? "border-ink text-ink hover:bg-ink hover:text-paper"
                          : "border-press bg-press text-press-on hover:bg-press/90"
                      }`}
                    >
                      {busy ? (
                        <LoadingSpinner size="sm" color="current" />
                      ) : following ? (
                        <UserCheck size={16} aria-hidden="true" />
                      ) : (
                        <UserPlus size={16} aria-hidden="true" />
                      )}
                      {following ? "Following" : "Follow"}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="min-h-[44px] border-2 border-ink px-4 font-label text-label text-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← Previous
                </button>

                <span className="inline-flex items-center px-4 font-label text-folio text-ink-2 tabular-nums">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="min-h-[44px] border-2 border-ink px-4 font-label text-label text-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UsersPage;
