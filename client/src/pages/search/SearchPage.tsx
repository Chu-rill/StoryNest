import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { searchPosts } from "../../services/postService";
import { Post } from "../../types";
import PostCard from "../../components/post/PostCard";
import Input from "../../components/ui/Input";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { Search as SearchIcon } from "lucide-react";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  useDocumentTitle(query ? `Search: ${query}` : "Search");

  const [searchResults, setSearchResults] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState(query);

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await searchPosts(searchQuery);
      setSearchResults(results.posts);
    } catch (error) {
      console.error("Search failed:", error);
      setError(
        "Search isn’t working right now. Check your connection and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() });
    }
  };

  const handlePostUpdate = (updatedPost: Post) => {
    setSearchResults(
      searchResults.map((post) =>
        post.id === updatedPost.id ? updatedPost : post,
      ),
    );
  };

  return (
    <div className="mx-auto max-w-4xl pb-8">
      <hr className="border-rule" />
      <h1 className="mt-6 font-head text-head-lg [text-wrap:balance]">
        {query ? <>Stories about “{query}”</> : "Find a story"}
      </h1>

      <form onSubmit={handleSearch} role="search" className="mt-6">
        <Input
          type="search"
          aria-label="Search stories"
          placeholder="Search titles, summaries and tags"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          fullWidth
          icon={<SearchIcon size={18} />}
        />
      </form>

      <div aria-live="polite" className="border-t-[3px] border-rule">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <LoadingSpinner size="lg" text="Searching…" />
          </div>
        ) : error ? (
          <p
            role="alert"
            className="mt-6 border-2 border-danger bg-danger-tint p-4 text-ink"
          >
            {error}
          </p>
        ) : query && searchResults.length === 0 ? (
          <div className="py-12 text-center">
            <h2 className="font-head text-head-md">
              Nothing matched “{query}”
            </h2>
            <p className="mx-auto mt-3 max-w-md font-serif text-lede text-ink-2">
              Try a shorter word, or a tag like{" "}
              <span className="text-ink">travel</span>. Or browse{" "}
              <Link to="/" className="text-press-fg underline">
                the front page
              </Link>
              .
            </p>
          </div>
        ) : query ? (
          <>
            <p className="pt-3 font-label text-folio text-ink-3 tabular-nums">
              {searchResults.length}{" "}
              {searchResults.length === 1 ? "story" : "stories"}
            </p>
            <div className="divide-y divide-rule-soft">
              {searchResults.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onPostUpdate={handlePostUpdate}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="py-12 text-center font-serif text-lede text-ink-2">
            Search by a word from the title, the summary, or a tag.
          </p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
