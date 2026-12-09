---
version: 1
slug: "client-src-pages-home-homepage-tsx"
primary_target: "client/src/pages/home/HomePage.tsx"
related_targets: ["client/src/components/common/Navbar.tsx","client/src/pages/post/PostDetailPage.tsx"]
---

# StoryNest app — The Community Weekly

Scope: whole client app (shell, home feed, story rows, post detail + comments, editor create/edit, auth, profile/edit profile, People, search, 404). Home feed and post detail are Read mode; editor, auth, profile settings are Operate inside the same frame. Logged-out home carries a light pitch with Read and Write as equal paths.

Audience/job: anyone; most arrive to read (often from shared links), some to write. Success: within seconds a visitor knows ordinary people publish stories here, can find one worth reading, or start writing. Proof is the real posts and bylines; no invented community size, issue numbers, or featured writers.

Anti-goals (user): not precious, not hard to scan. Also not Medium-like.

User corrections: masthead spot colour changed from marigold to pressroom green #1F5C4A (user disliked the yellow).

Open: favicon/mark (proposal: green square, newsprint "SN"); halftone treatment of cover photos (optional).

## Direction contract

THESIS: StoryNest is a neighbourhood weekly whose readers write the columns: the feed is this week's front page, every writer a contributor. It refuses the category default of a white Medium column with thumbnails, and the broadsheet-editorial pastiche of italic serifs and hairlines.

OWN-WORLD: newsprint ground #E9E8E3, ink #161616, one spot ink, pressroom green #1F5C4A, owning the masthead band, active section, section flags, links and focus. Reversed section flags, ink column rules on one 12-column grid, condensed news grotesk (Archivo, narrow widths, heavy) for headlines and interface, Source Serif 4 for reading text. Dark: the paper at night, ink-black ground, newsprint text, green kept. Raises: one grid places everything; destructive actions isolated by deliberate space; a running folio always says where the reader is; headlines carry the visual weight; state is a mark (glyph), not only a hue.

STORY: the visitor sees a local paper of people's stories, reads the lead or scans sections, then reads a story in a calm column, responds (like, letter/comment, share), follows the writer, or writes their own through the same masthead.

FIRST VIEWPORT: full-width green masthead band; huge condensed uppercase STORYNEST nameplate left in newsprint, a one-line plain pitch beneath; right, two equal buttons "Start reading" (newsprint) and "Write a story" (ink). Below: a folio line (section · sort, date, search/log in), then the section index row (All + 9 categories, active reversed in green; Latest/Popular at right). Front page: lead story across 8 columns with green flag, ~76px condensed headline, byline, serif opening paragraph, actions; "Also this week" column in the remaining 4. Logged-in: compact band with nameplate, search, Write kept visible. Primary action: Start reading / Write a story, equal.

FORM: candidate 3 of 7 (community weekly), assigned by the roll; seed: seed:f16414bc5b1a2228

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
