# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who wants to write and publish. StoryNest is a general blogging platform with no topic restriction: personal essays, travel, food, opinions, technical posts. The people it serves are:

- **Writers**: people publishing posts, from occasional bloggers to regulars, who want readers and responses.
- **Readers**: people browsing the feed, following writers, and liking, commenting on and sharing posts. Reading requires no account; interacting does.

A small number of real people have signed up. Most usage so far is the creator's own, and the platform is open to growing beyond that.

## Product Purpose

A place to write and share posts and to find and follow other writers. Success means writers publish and come back, and readers find posts worth reading and respond to them.

The project is three things at once: a portfolio piece that shows the creator's full-stack and product skills, a working product with a few real users, and something the creator is open to expanding. Work should hold up to all three: credible to a reviewer, usable for real people, and able to grow.

## Positioning

Open to any topic, but tilted toward **stories rather than content**. The product should favour the human voice behind a post (narrative, perspective, the writer as a person) over SEO articles, engagement bait or growth hacks.

It aims to feel **small and warm**: a community where people follow and respond to each other, not an audience-growth machine. The difference from Medium, dev.to or Substack is in tone and scale, not in a unique feature.

## Operating Context

- **Writing:** writers draft in a rich-text editor or in Markdown, add a cover image (hosted on Cloudinary), pick one category and up to 5 tags, then publish.
- **Reading:** readers move between the home feed (Latest / Popular, filtered by category or tag), individual posts, search, and writer profiles.
- **Social:** following, likes, comments and shares are the interactions. Shares use the device's native share sheet, or copy the link where that isn't available.
- **Sign-in:** email and password, or Google OAuth.

## Capabilities and Constraints

- **Stack:** React + TypeScript + Vite + Tailwind client (`client/`); Express + MongoDB/Mongoose API (`server/`). JWT auth, with Google OAuth through Passport. Images on Cloudinary. Both apps deploy to Vercel (`vercel.json` in each).
- **Categories:** fixed and served by the API as one list in `server/constants/categories.js`: Technology, Travel, Food, Lifestyle, Health, Business, Art, Science, Other. Tags are free-form: 2–20 characters, letters, numbers, `_` and `-`.
- **Post format:** `rich` or `markdown`, chosen per post.
- **Light and dark themes:** both are supported. The app follows the OS until the user picks one.
- **Not built (do not link to or imply these exist):**
  - About, Privacy, Terms, Help and FAQ pages
  - notifications
  - a newsletter
  - official social media accounts
- **Undecided:** growth plans, monetisation, and moderation policy.

## Brand Commitments

- **Name:** StoryNest. There is no logo mark or favicon yet; the current favicon is the Vite default.
- **Voice:** warm and literary. It speaks to people as writers and readers, not as "users" or "creators", and avoids marketing language.

## Evidence on Hand

- **Real accounts:** a few people have signed up. There are no testimonials, quotes, user counts or press.
- **Do not invent:** community size, activity numbers, featured writers or quotes in any copy or design.
- **Sample content:** any example posts used in design work must be clearly placeholders.

## Product Principles

1. **The writing comes first.** Interface, social features and promotion step back so posts and their writers are what people notice.
2. **Warm, not loud.** Encourage responding and following. Don't optimise for virality, counters or streaks.
3. **Honest surface.** Show only what works and what's true: no dead links, placeholder features or invented social proof. The project is also judged as a portfolio, so every visible detail should hold up.
4. **Open to every writer.** Any topic and any experience level is welcome. The product favours a personal voice without walling off other kinds of posts.
