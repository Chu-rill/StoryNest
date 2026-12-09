import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import axios from "axios";
import {
  getPosts,
  getTopTags,
  FeedSort,
  TopTag,
} from "../../services/postService";
import { useCategories } from "../../hooks/useCategories";
import { Post } from "../../types";
import PostCard from "../../components/post/PostCard";
import { RotateCw, PenLine, AlertTriangle } from "lucide-react";
import Button from "../../components/ui/Button";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { writeSignupState } from "../../components/auth/writeIntent";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

// Say what went wrong in terms the reader can act on.
const describeFeedError = (error: unknown): string => {
  if (axios.isAxiosError(error) && !error.response) {
    return "Couldn't reach StoryNest. Check your connection, then try again.";
  }
  return "Something went wrong on our side while loading stories. Try again in a moment.";
};

const FeedSkeleton: React.FC = () => (
  <div role="status">
    <span className="sr-only">Loading stories…</span>
    <div className="grid gap-x-8 lg:grid-cols-12" aria-hidden="true">
      <div className="lg:col-span-8 lg:border-r lg:border-rule lg:pr-8 motion-safe:animate-pulse">
        <div className="h-5 w-20 bg-press/40" />
        <div className="mt-4 h-12 w-11/12 bg-ink/10" />
        <div className="mt-3 h-12 w-2/3 bg-ink/10" />
        <div className="mt-6 h-3 w-48 bg-ink/10" />
        <div className="mt-6 h-4 w-full max-w-xl bg-ink/10" />
        <div className="mt-2 h-4 w-5/6 max-w-xl bg-ink/10" />
      </div>
      <div className="mt-8 space-y-6 lg:col-span-4 lg:mt-0 motion-safe:animate-pulse">
        {[0, 1, 2].map((i) => (
          <div key={i} className="border-b border-rule pb-4">
            <div className="h-3 w-16 bg-press/30" />
            <div className="mt-2 h-6 w-11/12 bg-ink/10" />
            <div className="mt-2 h-3 w-32 bg-ink/10" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const HomePage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // After the first edition arrives, a new section or sort keeps the current
  // stories on the page, dimmed, until the next ones land: no blank flash.
  const [hasLoaded, setHasLoaded] = useState(false);
  const hasLoadedRef = useRef(false);
  // Dims the stories only when the next ones are slow to arrive; a quick
  // answer clears the timer first, so the feed never flickers.
  const [isStale, setIsStale] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Section, sort and page live in the address (/?section=Travel&sort=popular
  // &page=2), so Back from a story, a bookmark or a shared link returns the
  // reader to the same place. A new section or sort is a new history entry;
  // turning a page replaces the current one.
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("section") || null;
  const sortBy: FeedSort =
    searchParams.get("sort") === "popular" ? "popular" : "latest";
  const currentPage = Math.max(
    1,
    Number.parseInt(searchParams.get("page") ?? "", 10) || 1,
  );
  const updateFeed = (
    next: { section?: string | null; sort?: FeedSort; page?: number },
    replace: boolean,
  ) => {
    const params = new URLSearchParams(searchParams);
    const set = (key: string, value: string | null) =>
      value ? params.set(key, value) : params.delete(key);
    if ("section" in next) set("section", next.section ?? null);
    if ("sort" in next) set("sort", next.sort === "popular" ? "popular" : null);
    if ("page" in next)
      set("page", next.page && next.page > 1 ? String(next.page) : null);
    setSearchParams(params, { replace });
  };
  const setCurrentPage = (page: number) => updateFeed({ page }, true);
  const [totalPages, setTotalPages] = useState(1);
  useDocumentTitle(activeCategory);
  const [reloadKey, setReloadKey] = useState(0);
  const { categories } = useCategories();
  const { isAuthenticated } = useAuth();
  const [topTags, setTopTags] = useState<TopTag[]>([]);

  // Tags are a secondary way in; if they fail to load, the list just stays hidden.
  useEffect(() => {
    let active = true;
    getTopTags(10)
      .then((tags) => active && setTopTags(tags))
      .catch(() => active && setTopTags([]));
    return () => {
      active = false;
    };
  }, []);
  const feedTopRef = useRef<HTMLDivElement>(null);

  // The section index's green block is a paper-on-green copy of the tab
  // labels, clipped to the chosen tab; the clip slides (see .section-block). Until it has been measured the active tab fills
  // itself, so the selection never depends on this script.
  const sectionsRef = useRef<HTMLElement>(null);
  const [block, setBlock] = useState<{ x: number; w: number } | null>(null);
  // The fade and end padding that hint at more sections appear only when
  // the tabs really overflow; otherwise they would clip the last tab.
  const [sectionsOverflow, setSectionsOverflow] = useState(false);
  // undefined until the first render, so arriving on the page never scrolls
  const shownCategory = useRef<string | null | undefined>(undefined);
  useLayoutEffect(() => {
    const nav = sectionsRef.current;
    if (!nav) return;
    const measure = () => {
      const tab = nav.querySelector<HTMLElement>('[aria-pressed="true"]');
      setBlock(tab ? { x: tab.offsetLeft, w: tab.offsetWidth } : null);
      const tabs = nav.querySelectorAll<HTMLElement>("button");
      const last = tabs[tabs.length - 1];
      const contentWidth = last ? last.offsetLeft + last.offsetWidth : 0;
      setSectionsOverflow(contentWidth > nav.clientWidth + 1);
    };
    measure();
    // Tab widths change when the web fonts arrive and when the row reflows.
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    nav.querySelectorAll("button").forEach((b) => observer.observe(b));
    document.fonts?.ready.then(measure);

    // When the reader picks a different section (not on arrival, and not
    // when the list of sections loads), bring the chosen tab into view on
    // narrow screens where the row scrolls.
    const changed =
      shownCategory.current !== undefined &&
      shownCategory.current !== activeCategory;
    shownCategory.current = activeCategory;
    if (changed) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      // Scroll only the tab row (never the page), and far enough that the
      // chosen tab clears the 2.5rem fade at the row's end.
      const tab = nav.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (tab) {
        const fade = 40;
        const left = tab.offsetLeft;
        const right = left + tab.offsetWidth;
        const viewStart = nav.scrollLeft;
        const viewEnd = viewStart + nav.clientWidth - fade;
        const target =
          right > viewEnd
            ? right - nav.clientWidth + fade
            : left < viewStart
              ? left
              : null;
        if (target !== null) {
          nav.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
        }
      }
    }
    return () => observer.disconnect();
  }, [activeCategory, categories]);

  useEffect(() => {
    // Each view change aborts the previous request, so a slow response for
    // an old filter can never overwrite the current one.
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);
    const staleTimer = hasLoadedRef.current
      ? window.setTimeout(() => setIsStale(true), 100)
      : undefined;
    const settle = () => {
      window.clearTimeout(staleTimer);
      setIsStale(false);
    };

    getPosts(
      {
        page: currentPage,
        limit: 10,
        sort: sortBy,
        ...(activeCategory ? { category: activeCategory } : {}),
      },
      controller.signal,
    )
      .then((response) => {
        // A page can disappear (posts deleted); fall back to the last one.
        if (response.posts.length === 0 && currentPage > response.pages) {
          setCurrentPage(response.pages);
          return;
        }
        settle();
        setPosts(response.posts);
        setTotalPages(response.pages);
        setIsLoading(false);
        setHasLoaded(true);
        hasLoadedRef.current = true;
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.error("Failed to fetch posts:", err);
        settle();
        setError(describeFeedError(err));
        setIsLoading(false);
      });

    return () => {
      window.clearTimeout(staleTimer);
      controller.abort();
    };
  }, [currentPage, sortBy, activeCategory, reloadKey]);

  // Bring the reader back to the top of the list when they change page.
  // Compares with the page last shown, so arriving (or a repeated effect
  // run in development) never scrolls.
  const shownPage = useRef(currentPage);
  useEffect(() => {
    if (shownPage.current === currentPage) return;
    shownPage.current = currentPage;
    feedTopRef.current?.scrollIntoView({ block: "start" });
  }, [currentPage]);

  const handlePostUpdate = (updatedPost: Post) => {
    setPosts((current) =>
      current.map((post) => (post.id === updatedPost.id ? updatedPost : post)),
    );
  };

  const handleSortChange = (newSortBy: FeedSort) => {
    if (sortBy !== newSortBy) {
      updateFeed({ sort: newSortBy, page: 1 }, false);
    }
  };

  const handleCategoryChange = (category: string | null) => {
    if (activeCategory !== category) {
      updateFeed({ section: category, page: 1 }, false);
    }
  };

  const today = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  // Page one of the front page leads with the newest story and a column of
  // three more beside it; later pages are plain lists.
  const isFrontPage = currentPage === 1;
  const lead = isFrontPage ? posts[0] : undefined;
  const briefs = isFrontPage ? posts.slice(1, 4) : [];
  const rows = isFrontPage ? posts.slice(4) : posts;
  const sectionName = activeCategory ?? "Front page";

  const sectionButton = (label: string, value: string | null) => {
    const active = activeCategory === value;
    return (
      <button
        key={label}
        onClick={() => handleCategoryChange(value)}
        aria-pressed={active}
        className={`section-tab flex min-h-[44px] flex-shrink-0 items-center border-r border-rule px-3.5 font-section text-section ${
          active
            ? block
              ? "text-ink"
              : "bg-press text-press-on"
            : "text-ink hover:bg-sheet"
        }`}
      >
        {label}
      </button>
    );
  };

  const sortButton = (label: string, value: FeedSort) => (
    <button
      onClick={() => handleSortChange(value)}
      aria-pressed={sortBy === value}
      className={`min-h-[44px] px-1 font-section text-section ${
        sortBy === value
          ? "text-ink underline decoration-[3px] underline-offset-[6px]"
          : "text-ink-3 hover:text-ink"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <h1 className="sr-only">StoryNest front page</h1>

      {/* Folio: where the reader is */}
      <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-rule pb-2 font-label text-folio text-ink-2 sm:grid-cols-[1fr_auto_1fr]">
        <p>
          {sectionName}
          {/* On phones the sort tabs sit beside this and say it already. */}
          <span className="hidden sm:inline">
            {" · "}
            {sortBy === "popular" ? "Most liked" : "Latest"}
          </span>
          {currentPage > 1 && ` · Page ${currentPage}`}
        </p>
        <p className="hidden sm:block">{today}</p>
        {/* Logged out, the front page header has no search box: the folio
            carries the way to it. Logged in, the header has one. */}
        <p className="hidden items-center justify-self-end gap-4 sm:flex">
          {!isAuthenticated && (
            <Link to="/search" className="hover:text-press-fg hover:underline">
              Search
            </Link>
          )}
        </p>
        <div
          className="flex items-center gap-3 justify-self-end sm:hidden"
          role="group"
          aria-label="Sort stories"
        >
          {sortButton("Latest", "latest")}
          {sortButton("Most liked", "popular")}
        </div>
      </div>

      {/* Section index: categories as the paper's sections */}
      <div
        className="flex items-stretch border-b-[3px] border-rule"
        ref={feedTopRef}
      >
        <nav
          ref={sectionsRef}
          aria-label="Sections"
          className={`scrollbar-none relative -ml-px flex flex-1 overflow-x-auto border-l border-rule ${
            sectionsOverflow
              ? "pr-10 [mask-image:linear-gradient(to_right,black_calc(100%-2.5rem),transparent)]"
              : ""
          }`}
        >
          {sectionButton("All", null)}
          {categories.map((category) => sectionButton(category, category))}
          {block && (
            <div
              aria-hidden="true"
              className="section-block pointer-events-none absolute inset-y-0 left-0 flex w-max"
              style={{
                clipPath: `inset(0 calc(100% - ${block.x + block.w}px) 0 ${block.x}px)`,
              }}
            >
              {["All", ...categories].map((label) => (
                <span
                  key={label}
                  className="flex min-h-[44px] flex-shrink-0 items-center border-r border-rule bg-press px-3.5 font-section text-section text-press-on"
                >
                  {label}
                </span>
              ))}
            </div>
          )}
        </nav>
        <div
          className="hidden flex-shrink-0 items-center gap-4 pl-4 sm:flex"
          role="group"
          aria-label="Sort stories"
        >
          {sortButton("Latest", "latest")}
          {sortButton("Most liked", "popular")}
        </div>
      </div>

      <section
        id="feed"
        aria-label={`${sectionName} stories`}
        className={`feed-edition scroll-mt-4 pt-6 ${isStale ? "is-refreshing" : ""}`}
        aria-busy={isLoading}
      >
        {isLoading && !hasLoaded ? (
          <FeedSkeleton />
        ) : error ? (
          <div
            role="alert"
            className="flex flex-col gap-4 border-2 border-danger bg-danger-tint p-5 sm:flex-row sm:items-center"
          >
            <AlertTriangle
              size={22}
              className="flex-shrink-0 text-danger"
              aria-hidden="true"
            />
            <p className="flex-1 text-ink">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setReloadKey((k) => k + 1)}
              icon={<RotateCw size={16} />}
            >
              Try again
            </Button>
          </div>
        ) : posts.length === 0 ? (
          <div className="border-y-[3px] border-rule py-14 text-center">
            <h2 className="mx-auto max-w-xl font-head text-head-md">
              {activeCategory
                ? `No ${activeCategory} stories yet`
                : "No stories yet"}
            </h2>
            <p className="mx-auto mt-3 max-w-md font-serif text-lede text-ink-2">
              {activeCategory
                ? "This section is waiting for its first story. Write it, or read the rest of the paper."
                : "The first page is blank. Every paper starts with someone’s first story."}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to={isAuthenticated ? "/create-post" : "/register"}
                state={isAuthenticated ? undefined : writeSignupState}
                className="inline-flex min-h-[44px] items-center gap-2 bg-press px-5 font-label text-meta text-press-on hover:bg-press/90"
              >
                <PenLine size={16} aria-hidden="true" />
                {activeCategory ? "Write the first one" : "Write a story"}
              </Link>
              {activeCategory && (
                <Button
                  variant="outline"
                  onClick={() => handleCategoryChange(null)}
                >
                  Show all stories
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid gap-x-8 lg:grid-cols-12">
            {lead && (
              <div className="lg:col-span-8 lg:row-start-1 lg:border-r lg:border-rule lg:pr-8">
                <PostCard
                  post={lead}
                  onPostUpdate={handlePostUpdate}
                  variant="lead"
                />
              </div>
            )}

            {(briefs.length > 0 || topTags.length > 0) && (
              <aside
                aria-label="More from StoryNest"
                className="mt-2 border-t-[3px] border-rule pt-3 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:mt-0 lg:border-t-0 lg:pt-0"
              >
                {briefs.length > 0 && (
                  <section aria-labelledby="also-heading">
                    <h2
                      id="also-heading"
                      className="border-b-[3px] border-rule pb-1.5 font-head text-head-sm uppercase"
                    >
                      In brief
                    </h2>
                    <div className="divide-y divide-rule">
                      {briefs.map((post) => (
                        <PostCard
                          key={post.id}
                          post={post}
                          onPostUpdate={handlePostUpdate}
                          variant="brief"
                        />
                      ))}
                    </div>
                  </section>
                )}
                {topTags.length > 0 && (
                  <section
                    aria-labelledby="tags-heading"
                    className={briefs.length > 0 ? "mt-8" : ""}
                  >
                    <h2
                      id="tags-heading"
                      className="border-b-[3px] border-rule pb-1.5 font-head text-head-sm uppercase"
                    >
                      Talked about
                    </h2>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                      {topTags.map((tag) => (
                        <li key={tag.name}>
                          <Link
                            to={`/tag/${encodeURIComponent(tag.name)}`}
                            className="inline-flex min-h-[36px] items-center font-sans text-ui font-semibold text-press-fg hover:underline"
                          >
                            #{tag.name}
                            <span className="ml-1.5 text-label font-normal text-ink-3 tabular-nums">
                              {tag.count}{" "}
                              {tag.count === 1 ? "story" : "stories"}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </aside>
            )}

            {rows.length > 0 && (
              <div
                className={
                  lead
                    ? "mt-2 border-t-[3px] border-rule lg:col-span-12 lg:row-start-2"
                    : "lg:col-span-8 lg:row-start-1 lg:border-r lg:border-rule lg:pr-8"
                }
              >
                <div className={lead ? "grid gap-x-8 lg:grid-cols-2" : ""}>
                  {rows.map((post, i) => (
                    <div
                      key={post.id}
                      className={[
                        i > 0 ? "border-t border-rule-soft" : "",
                        lead && i === 1 ? "lg:border-t-0" : "",
                        lead && i % 2 === 1
                          ? "lg:border-l lg:border-rule-soft lg:pl-8"
                          : "",
                      ].join(" ")}
                    >
                      <PostCard post={post} onPostUpdate={handlePostUpdate} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {!error && totalPages > 1 && (
          <nav
            aria-label="Pages"
            className="mt-8 flex items-center justify-between border-t-[3px] border-rule pt-4"
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={isLoading || currentPage === 1}
              className={`whitespace-nowrap ${currentPage === 1 ? "invisible" : ""}`}
            >
              <span className="sm:hidden">
                ← {sortBy === "popular" ? "Previous" : "Newer"}
              </span>
              <span className="hidden sm:inline">
                {sortBy === "popular" ? "← More liked" : "← Newer stories"}
              </span>
            </Button>
            <p
              aria-live="polite"
              className="whitespace-nowrap font-label text-folio text-ink-2 tabular-nums"
            >
              Page {currentPage} of {totalPages}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={isLoading || currentPage === totalPages}
              className={`whitespace-nowrap ${currentPage === totalPages ? "invisible" : ""}`}
            >
              <span className="sm:hidden">
                {sortBy === "popular" ? "Next" : "Older"} →
              </span>
              <span className="hidden sm:inline">
                {sortBy === "popular" ? "Less liked →" : "Older stories →"}
              </span>
            </Button>
          </nav>
        )}
      </section>
    </div>
  );
};

export default HomePage;
