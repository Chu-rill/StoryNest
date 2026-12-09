import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { writeSignupState } from "../auth/writeIntent";
import {
  Menu,
  X,
  Search,
  User,
  LogOut,
  Moon,
  Sun,
  PenLine,
  Users,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import Avatar from "../ui/Avatar";

// The masthead. On the logged-out front page it is the full band with the
// pitch and the two equal ways in; everywhere else it is a compact band.
const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  // Log in and Sign up bring the reader back here afterwards; on the auth
  // pages themselves they keep whatever return path is already set.
  const authState = ["/login", "/register"].includes(location.pathname)
    ? location.state
    : { from: location };
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isFrontPage = location.pathname === "/" && !isAuthenticated;
  const themeLabel =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    navigate("/");
  };

  // Close menus on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  // Close the account menu on outside click or Escape
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const bandLink =
    "inline-flex min-h-[44px] items-center gap-1.5 px-2 font-label text-label text-press-on/90 hover:text-press-on hover:underline";
  const iconButton =
    "inline-flex h-11 w-11 items-center justify-center text-press-on/90 hover:text-press-on focus-visible:outline-press-on";

  const searchForm = (id: string, className = "") => (
    <form
      onSubmit={handleSearch}
      role="search"
      className={`relative ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        Search stories, writers and tags
      </label>
      <input
        id={id}
        type="search"
        placeholder="Search stories, writers, tags"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full border border-press-on/40 bg-press-on/10 py-2 pl-9 pr-3 text-sm text-press-on placeholder:text-press-on/90 focus:border-press-on focus:bg-press-on/15 focus:outline-none"
      />
      <Search
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-press-on/80"
      />
    </form>
  );

  const writeButton = (
    <Link
      to="/create-post"
      className="inline-flex min-h-[44px] items-center gap-2 bg-blackink px-4 font-label text-label text-newsprint hover:bg-blackink/80"
    >
      <PenLine size={16} aria-hidden="true" />
      Write
    </Link>
  );

  return (
    <header className="on-band border-b-4 border-blackink bg-band text-press-on">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        {/* Top row: nameplate (compact) + tools */}
        <div className="flex min-h-16 items-center justify-between gap-4">
          {isFrontPage ? (
            <span aria-hidden="true" />
          ) : (
            <Link
              to="/"
              className="font-nameplate text-[2rem] uppercase leading-none text-press-on"
              aria-label="StoryNest, front page"
            >
              StoryNest
            </Link>
          )}

          {!isFrontPage && (
            <div className="hidden max-w-md flex-1 md:block">
              {searchForm("search-desktop")}
            </div>
          )}

          <nav aria-label="Account" className="flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/users"
                  className={`${bandLink} hidden md:inline-flex`}
                >
                  <Users size={16} aria-hidden="true" />
                  People
                </NavLink>
                <button
                  onClick={toggleTheme}
                  className={`${iconButton} hidden md:inline-flex lg:w-auto lg:gap-1.5 lg:px-2`}
                  aria-label={themeLabel}
                >
                  {theme === "dark" ? (
                    <Sun size={19} aria-hidden="true" />
                  ) : (
                    <Moon size={19} aria-hidden="true" />
                  )}
                  <span className="hidden font-label text-label lg:inline">
                    {theme === "dark" ? "Light" : "Dark"}
                  </span>
                </button>
                <div className="ml-1">{writeButton}</div>
                <div
                  className="relative ml-2 hidden md:block"
                  ref={dropdownRef}
                >
                  <button
                    className="flex h-11 w-11 items-center justify-center"
                    onClick={() => setIsDropdownOpen((open) => !open)}
                    aria-expanded={isDropdownOpen}
                    aria-controls="account-menu"
                    aria-label="Your account"
                  >
                    <Avatar
                      src={user?.profilePicture}
                      fallback={user?.username}
                      size="sm"
                      className="ring-2 ring-newsprint/80"
                    />
                  </button>
                  {isDropdownOpen && (
                    <div
                      id="account-menu"
                      className="drop-in absolute right-0 z-20 mt-1 w-52 border border-rule bg-sheet py-1 text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]"
                    >
                      <p className="border-b border-rule-soft px-4 pb-2 pt-1 text-sm text-ink-3">
                        Signed in as{" "}
                        <span className="font-semibold text-ink">
                          {user?.username}
                        </span>
                      </p>
                      <Link
                        to="/profile"
                        className="flex min-h-[44px] items-center gap-2 px-4 text-sm hover:bg-paper"
                      >
                        <User size={16} aria-hidden="true" /> Your page
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex min-h-[44px] w-full items-center gap-2 px-4 text-left text-sm hover:bg-paper"
                      >
                        <LogOut size={16} aria-hidden="true" /> Log out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={toggleTheme}
                  className={`${iconButton} hidden md:inline-flex lg:w-auto lg:gap-1.5 lg:px-2`}
                  aria-label={themeLabel}
                >
                  {theme === "dark" ? (
                    <Sun size={19} aria-hidden="true" />
                  ) : (
                    <Moon size={19} aria-hidden="true" />
                  )}
                  <span className="hidden font-label text-label lg:inline">
                    {theme === "dark" ? "Light" : "Dark"}
                  </span>
                </button>
                {/* The same two doors on every page, front page included.
                    Under 360px (outside the front page, where the nameplate
                    shares the row) the menu carries Log in. */}
                <Link
                  to="/login"
                  state={authState}
                  className={
                    isFrontPage
                      ? bandLink
                      : `${bandLink} hidden min-[360px]:inline-flex`
                  }
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  state={authState}
                  className="ml-1 inline-flex min-h-[44px] items-center border-2 border-press-on px-3 font-label text-label text-press-on hover:bg-newsprint hover:text-band"
                >
                  Sign up
                </Link>
              </>
            )}
            <button
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`${iconButton} md:hidden`}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </nav>
        </div>

        {/* The front-page band: nameplate, pitch, and two equal ways in */}
        {isFrontPage && (
          <div className="grid gap-5 pb-6 pt-2 sm:gap-6 sm:pb-7 md:grid-cols-[1fr_auto] md:items-end md:pb-8">
            <div>
              <Link
                to="/"
                className="block font-nameplate text-nameplate uppercase leading-[0.85] text-press-on"
                aria-label="StoryNest, front page"
              >
                StoryNest
              </Link>
              <p className="mt-3 max-w-[38rem] text-lg sm:mt-4 font-semibold leading-snug text-press-on sm:text-xl">
                Stories written by people like you. Read the latest, or write
                the next one.
              </p>
              <p className="mt-2 max-w-[38rem] text-press-on/85">
                Anyone can read. You’ll need an account to write, like, respond
                or follow.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <a
                href="#feed"
                className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap border-[3px] border-newsprint bg-newsprint px-3 font-label text-label min-[360px]:text-ui sm:px-6 text-blackink hover:bg-white"
              >
                Start reading
              </a>
              {/* The band only shows logged out: a new writer needs an
                  account first, so this door opens on sign-up, then the
                  editor. */}
              <Link
                to="/register"
                state={writeSignupState}
                className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap border-[3px] border-blackink bg-blackink px-3 font-label text-label min-[360px]:text-ui sm:px-6 text-newsprint hover:bg-blackink/85"
              >
                Write a story
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="drop-in border-t border-press-on/25 bg-band px-4 pb-4 pt-3 md:hidden"
        >
          {searchForm("search-mobile", "mb-3")}
          <nav aria-label="Menu" className="flex flex-col">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className={bandLink}>
                  <User size={16} aria-hidden="true" /> Your page
                </Link>
                <Link to="/users" className={bandLink}>
                  <Users size={16} aria-hidden="true" /> People
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" state={authState} className={bandLink}>
                  Log in
                </Link>
                <Link to="/register" state={authState} className={bandLink}>
                  Sign up
                </Link>
              </>
            )}
            <button onClick={toggleTheme} className={`${bandLink} text-left`}>
              {theme === "dark" ? (
                <Sun size={16} aria-hidden="true" />
              ) : (
                <Moon size={16} aria-hidden="true" />
              )}
              {theme === "dark" ? "Light theme" : "Dark theme"}
            </button>
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className={`${bandLink} mt-3 border-t border-press-on/25 pt-3 text-left`}
              >
                <LogOut size={16} aria-hidden="true" /> Log out
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
