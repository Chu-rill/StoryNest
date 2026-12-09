---
name: StoryNest
description: A neighbourhood weekly whose readers write the columns.
colors:
  newsprint-paper: "#E9E8E3"
  raised-sheet: "#F4F3EE"
  press-black: "#161616"
  ink-secondary: "#3A3A36"
  ink-metadata: "#5E5D57"
  column-rule: "#161616"
  soft-rule: "#C9C7BF"
  pressroom-green: "#1F5C4A"
  press-on: "#F4F3EE"
  danger-red: "#A4231B"
  danger-tint: "#F6E4E0"
  band-newsprint: "#F4F3EE"
  band-blackink: "#161616"
  night-paper: "#141413"
  night-sheet: "#1E1E1C"
  night-ink: "#ECEBE6"
  night-ink-secondary: "#C4C2BA"
  night-ink-metadata: "#9A988F"
  night-column-rule: "#8C8A83"
  night-soft-rule: "#33332F"
  night-green-text: "#86C9AE"
  night-green-field: "#2B765F"
  night-danger: "#F08A80"
  night-danger-tint: "#3A1C19"
typography:
  nameplate:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 1.5rem + 6.5vw, 7rem)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 62"
  headline-lg:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 0.9rem + 4.4vw, 4.75rem)"
    fontWeight: 850
    lineHeight: 0.94
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 70"
  headline-md:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 850
    lineHeight: 1.02
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 70"
  title:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 850
    lineHeight: 1.08
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 70"
  section:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 800
    lineHeight: 1
    fontVariation: "'wdth' 75"
  body-reading:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  body-summary:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lede:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body-dek:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  body-ui:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 750
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 80"
  folio:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 750
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 80"
  flag:
    fontFamily: "Archivo Variable, Archivo, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 85"
rounded:
  none: "0px"
spacing:
  gutter: "16px"
  gutter-wide: "24px"
  column-gap: "32px"
  story-row: "24px"
  panel: "24px"
components:
  button-primary:
    backgroundColor: "{colors.pressroom-green}"
    textColor: "{colors.press-on}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.press-black}"
    textColor: "{colors.newsprint-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.press-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.press-black}"
    textColor: "{colors.newsprint-paper}"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.danger-red}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "40px"
  button-danger-hover:
    backgroundColor: "{colors.danger-red}"
    textColor: "{colors.newsprint-paper}"
  band-button-read:
    backgroundColor: "{colors.band-newsprint}"
    textColor: "{colors.band-blackink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  band-button-write:
    backgroundColor: "{colors.band-blackink}"
    textColor: "{colors.band-newsprint}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  field:
    backgroundColor: "{colors.raised-sheet}"
    textColor: "{colors.press-black}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  section-flag:
    backgroundColor: "{colors.pressroom-green}"
    textColor: "{colors.press-on}"
    typography: "{typography.flag}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  section-tab:
    backgroundColor: "transparent"
    textColor: "{colors.press-black}"
    typography: "{typography.section}"
    padding: "0 14px"
    height: "44px"
  section-tab-active:
    backgroundColor: "{colors.pressroom-green}"
    textColor: "{colors.press-on}"
  masthead-band:
    backgroundColor: "{colors.pressroom-green}"
    textColor: "{colors.press-on}"
    typography: "{typography.nameplate}"
  avatar-fallback:
    backgroundColor: "{colors.pressroom-green}"
    textColor: "{colors.press-on}"
    rounded: "{rounded.none}"
---

# Design System: StoryNest

## Overview

**Creative North Star: "The Community Weekly"**

StoryNest is set as a neighbourhood weekly whose readers write the columns. The feed is this week's front page and every writer is a contributor. Three inks do all the work: newsprint paper, black ink, and one spot ink, pressroom green. Headlines carry the visual weight, set in a condensed, heavy news grotesk; the reading text is a calm serif in a single column. One 12-column grid places everything, and heavy ink rules divide it the way a printed page is divided.

The system refuses two easy defaults: the white Medium column with thumbnails, and the broadsheet pastiche of italic serifs and hairlines. It is meant to be easy to scan and not precious. Density is a newspaper's: stories sit directly on the paper, separated by rules rather than boxed in cards, and the interface speaks in the same condensed face as the headlines.

At night the paper turns black and the type turns to newsprint, but the green band and everything printed on it stay exactly as they are (`bg-band`, `newsprint`, `blackink`, all fixed). On the band the focus ring switches to newsprint (`.on-band`), since a green ring vanishes on green. The paper is the same paper.

Contrast is checked pair by pair in both themes: body and meta text, links, flags, danger text, alerts and the band's own text clear 4.5:1; field borders, the focus ring, the selected section and toast icons clear 3:1. Disabled controls are exempt and run at 50% opacity.

**Key Characteristics:**
- Newsprint ground, black ink, one spot ink (pressroom green) that owns the masthead, the active section, section flags, links and focus.
- Condensed heavy Archivo for headlines, flags and interface; Source Serif 4 for anything read at length.
- Square corners everywhere; stories are flat on the paper, separated by ink rules.
- A running folio tells the reader where they are, when there is somewhere to tell (a section, a sort, a way back). Otherwise a bare rule opens the page and the heading names it.
- State is shown by a mark (filled heart, underline, reversed tab) as well as by colour.

## Colors

Newsprint, ink and one spot ink; everything else is a tint of the ink.

### Primary
- **Pressroom Green** (`pressroom-green`): the spot ink as a field. The masthead band, the active section tab, reversed section flags, the primary button, avatar fallbacks, selection highlight and the blockquote rule.
- **Night green field** (`night-green-field`, `--press` at night): at night every green field on the paper lifts to #2B765F so flags, the selected section and buttons still separate from the black paper (3.4:1) while newsprint text on them holds 4.9:1. The masthead band is the exception: it uses the fixed `band` token (#1F5C4A) day and night.
- **Pressroom Green as text** (`pressroom-green` by day, `night-green-text` at night): links, tags, the "Yours" mark, liked and shared states, the focus ring and the input focus border. At night the field stays dark green but green text lifts to the lighter value so it reads on black.

### Neutral
- **Newsprint Paper** (`newsprint-paper`; `night-paper` at night): the page ground.
- **Raised Sheet** (`raised-sheet`; `night-sheet` at night): inputs, menus, dialogs, form panels, image placeholders. The only lifted surface.
- **Press Black** (`press-black`; `night-ink`): headlines and body text, and the secondary button.
- **Ink Secondary** (`ink-secondary`): summaries, standfirsts, action rows.
- **Ink Metadata** (`ink-metadata`; `night-ink-metadata`): bylines, dates, read times, placeholders, hints.
- **Column Rule** (`column-rule`; `night-column-rule`): strong rules: under the section index, between the lead and its rail, above rows, under rail headings.
- **Soft Rule** (`soft-rule`; `night-soft-rule`): dividers between story rows and comments, card borders.
- **Danger Red** and **Danger Tint** (`danger-red`, `danger-tint`; night values `night-danger`, `night-danger-tint`): destructive buttons, field errors, the feed error panel. Nothing else.

### Band inks
- **Band Newsprint** and **Band Blackink** (`band-newsprint`, `band-blackink`): fixed inks for anything printed on the green band: the "Start reading" and "Write" buttons, the 4px black rule under the masthead, the ring around the account avatar. They are literal values, not theme variables.

### Named Rules
**The One Spot Ink Rule.** Green is the only colour besides paper, ink and danger. It marks where the reader is (masthead, active section, flags) and what they can act on (links, focus, primary action). Never introduce a second accent, and never use green as a decorative wash.

**The Band Doesn't Flip Rule.** The masthead band is green with newsprint type in both themes. Anything set on it uses the fixed band inks, never `paper`/`ink` tokens, which would invert at night and break the band.

**The Danger Is Only Danger Rule.** Red appears only for destruction and errors. A red element is always either a delete or a failure.

## Typography

**Display Font:** Archivo Variable (with Archivo, Arial Narrow), driven by its width axis
**Body Font:** Source Serif 4 Variable (with Source Serif 4, Georgia)
**Interface Font:** Archivo Variable at normal width (with system-ui)

**Character:** One grotesk family pressed narrow and heavy does the shouting: nameplate, headlines, section names, labels, flags. The serif does the reading. The contrast between a narrow 850-weight headline and a relaxed serif paragraph is the whole voice of the page.

### Hierarchy
- **Nameplate** (900, width 62%, fluid 3–7rem, line-height 0.82, uppercase): "STORYNEST" in the full front-page band only. The compact band uses the same cut at 2rem.
- **Headline Large** (850, width 70%, fluid 2.25–4.75rem, 0.94): the front-page lead and the article title, and page titles on the copy-desk pages (Log in, Search, People, profile, 404). Balanced wrapping.
- **Headline Medium** (850, width 70%, 1.875rem, 1.02): story rows, empty-state headings, search results.
- **Title** (850, width 70%, 1.375rem, 1.08): brief entries, dialog titles, and, uppercase over a 3px rule, rail and section headings ("In brief this week", "Talked about", "Responses").
- **Section** (800, width 75%, 1.0625rem, uppercase): the section index and the Latest/Popular sort.
- **Body Reading** (Source Serif 4, 1.1875rem, 1.65, 65ch max): article text through the prose styles. Prose headings switch back to the condensed grotesk.
- **Dek** (Source Serif 4, 1.25rem, 1.5; `text-dek`): the lead story's summary and the article standfirst. Roman, never italic.
- **Lede** (Source Serif 4, 1.125rem, 1.55; `text-lede`): the serif line under a page title (copy desk, People, search, 404, profile bio).
- **Summary** (Source Serif 4, 1.0625rem, 1.6; `text-summary`): row summaries, responses, people's bios, and the summary field in the editor. Max ~40rem.
- **UI** (Archivo, 0.9375rem, 1.5; `text-ui`): interface sentences and the lead's action row.
- **Meta** (Archivo, 0.875rem, 1.45; `text-meta`): bylines, dates, counts, hints. Each "· item" in a byline wraps as one unit.
- **Label** (750, width 80%, 0.06em tracking, uppercase, 0.8125rem; `text-label`): buttons, form labels, nav links. Button sizes step label → meta → ui for sm/md/lg.
- **Folio** (same cut as Label, 0.75rem; `text-folio`): the folio line, the footer line, pagination counter.
- **Flag** (800, width 85%, 0.1em tracking, uppercase, 0.75rem): reversed category flags.

Every size below the headlines is a named role token in `tailwind.config.js` that carries its own line height. Don't write one-off `text-[…rem]` values or add `leading-relaxed` on top of a role; add or adjust a role instead. Headings balance their lines and reading copy uses `text-wrap: pretty` (set once in `index.css`). At night, serif text gets 0.005em more tracking and the article body 1.72 leading. In the editor, the title field is set in the headline cut and the summary field in the summary serif, so writers see what readers will.

### Named Rules
**The Headlines Carry The Weight Rule.** Size and weight go to headlines, never to chrome. Nothing in the interface is heavier or larger than the headline it serves.

**The Serif Is For Reading Rule.** Source Serif 4 is used only for text meant to be read (article body, summaries, standfirsts, page intros, responses, confirmation copy). Interface text is never serif.

## Layout

One centred container (80rem max) with 16px gutters, 24px from `sm`. The front page sits on a 12-column grid with 32px column gaps: the lead story takes 8 columns, separated by a 1px ink rule from a 4-column rail ("In brief this week" briefs, "Talked about" tags). Below a 3px rule, the remaining stories run as two-up rows, divided by soft rules vertically and horizontally. Under `lg` everything stacks to one column and the rail drops below the lead behind its own 3px rule.

Above the feed, every page opens with a **folio**: a single line of small uppercase label text over a 1px ink rule, saying where the reader is (section · sort · page, today's date, Search and Log in on the front page; "Front page ← · category" on an article; "← Your page" or "← tomas’s page" over a follower list). Where a folio would only repeat the page's own heading (Log in, Sign up, Search, Write, Edit, profile pages) the page opens with the bare 1px ink rule instead. On the front page the section index follows: a row of ruled tabs (All plus the nine categories) closed by a 3px rule, scrolling sideways on small screens.

The article page narrows to a 46rem column with the body at 65ch. Copy-desk pages (auth, search) use narrow centred columns (28rem for auth, 56rem for search). Story rows breathe at 24px vertically; panels pad at 24px.

### Named Rules
**The One Grid Rule.** Everything aligns to the 12-column grid inside the 80rem container. Don't introduce free-floating centred blocks on feed pages.

**The Folio Rule.** Every page opens on a 1px ink rule. Text goes on that rule only when it tells the reader something the heading doesn't (where they are, how the list is sorted, the way back); a folio that repeats the heading is an eyebrow and is dropped. Nothing else sits above a heading as a small label line.

**The No Stray Dot Rule.** A line never starts or ends on a separator. Bylines give each item its own "·" and clip the one that opens a line (`.byline`); a folio that would wrap drops the part the page already shows beside it (on phones, the sort). Band buttons hold one line down to 320px wide: tighter padding on phones and the smaller label size below 360px.

## Elevation & Depth

Stories have no depth at all: they are type printed on paper, divided by rules. Depth exists only for things that float over the page, and is expressed by moving to the raised sheet with a ruled border plus one soft, low drop shadow. There are no hard offset shadows and no hover lifts.

### Shadow Vocabulary
- **Menu** (`box-shadow: 0 10px 30px -12px rgba(0,0,0,0.45)`): the account dropdown.
- **Dialog** (`box-shadow: 0 24px 60px -20px rgba(0,0,0,0.5)`): modals, over a 60% ink scrim.
- **Toast** (`box-shadow: 0 6px 20px -8px rgba(0,0,0,0.35)`): notifications.
- **Elevated panel** (`box-shadow: 0 12px 32px -18px rgba(0,0,0,0.4)`): the elevated Card variant for forms. Never on stories.

### Named Rules
**The Flat Story Rule.** A story never has a shadow, a background box or a hover lift. If a story needs separating, use a rule.

## Shapes

Every corner is square: buttons, inputs, flags, tabs, avatars, cover images, dialogs, toasts and code blocks (radius 0). Avatars are square portraits like byline photos. The only circle in the build is the loading spinner. Borders are the form language: 1px for soft dividers and fields, 2px for buttons and dialogs, 3px for section closes and the article action bar, 4px for the rule under the masthead and above the footer. Cover images crop to 16:9 for the lead and the article, 4:3 at 176px wide in story rows.

### Named Rules
**The Square Corner Rule.** No rounded corners anywhere. A radius is a sign the component came from somewhere else.

## Components

### Buttons
Square, set in the uppercase label face, with a 2px border on every variant so they line up.
- **Shape:** square (0), heights 40px (sm), 44px (md), 52px (lg).
- **Primary:** green field, newsprint text. Use for the main action on a page (Write a story, Post response, Search).
- **Secondary:** black field, paper text.
- **Outline:** transparent with a 2px ink border; fills with ink on hover. Cancel, pagination, Follow, Edit.
- **Ghost:** transparent, gains a soft-rule border and sheet ground on hover.
- **Danger:** outlined in red, fills red only on hover. Never a filled red button at rest.
- **Hover / Focus:** colour transitions at 150ms. Focus is the global 3px green outline, offset 2px.

### Section Flags
- **Style:** reversed: green field, newsprint text, uppercase flag type, 4px × 8px padding.
- **Use:** the story's category, directly above its headline, on lead stories, rows and the article. It is the category itself, so it counts as content rather than a label.

### Cards / Containers
- **Corner Style:** square.
- **Background:** raised sheet with a soft-rule border; or transparent with a 2px ink border (outlined).
- **Shadow Strategy:** flat by default; the elevated variant takes the elevated-panel shadow.
- **Use:** forms and panels only, never stories.
- **Internal Padding:** 24px, with header and footer separated by soft rules.

### Inputs / Fields
- **Style:** raised sheet, 1px metadata-ink border, square, 10px × 12px padding, metadata-ink placeholder. Labels sit above in the label face.
- **Focus:** border turns green, with a 2px green ring at 40%.
- **Error:** red border and ring; the message below in red with an alert icon so the error is not colour alone.
- **On the band:** the search field is translucent newsprint on green (10% fill, 40% border), with newsprint text.
- **Rich-text editor:** Quill is restyled from the tokens in `index.css` (`.rich-editor`, plain CSS outside Tailwind's layers because Quill's class names never appear in the source). Same border, focus ring and error state as a field; the toolbar sits on the paper colour over a soft rule; the writing area is set in the reading serif with headings in the condensed cut, so writers see their story the way readers will. Works in both themes.
- **Cover image:** a dashed metadata-ink drop area with one outline "Choose image" button, the file rules underneath, and a red message that says why a file was refused (too large, not an image). Once chosen, the image shows at 16:9 with a "Remove image" button.
- **Notices:** alerts are a full-border box (red border on the danger tint for errors; soft rule on the sheet for prompts). Never a stripe down one side.

### Lists of people
Follower, following and People lists share one row: square large avatar, the name in the title cut, the bio in the summary serif, and Follow (green field) or Following (outline) on the right, 44px tall, with `aria-pressed`. Rows are divided by soft rules.

### Navigation
- **Masthead band:** full-width green with a 4px black rule beneath. Logged out on the front page it is the full band: nameplate, a one-line pitch, and two equal 52px buttons, "Start reading" (newsprint) and "Write a story" (black). Everywhere else it is a compact 64px band: a 2rem nameplate, the search field, People, the theme toggle, a black "Write" button and the account avatar.
- **Band links:** newsprint at 90%, full on hover with underline; 44px targets.
- **Section index:** ruled tabs; the active tab is reversed in green. Sort options are text that takes a 3px underline when active.
- **Mobile:** the band collapses to nameplate, Write and a menu button; the menu opens on the band with search first.

### Story (lead, row, brief)
- **Lead:** optional 16:9 cover, flag, Headline Large, byline, serif summary, action row (Like · Respond · Share).
- **Row:** flag, Headline Medium, byline carrying like and response counts, serif summary clamped to three lines, optional 4:3 cover at right from `sm`.
- **Brief:** Title headline and byline, no avatar, no summary; lives in the rail.
- **Byline:** square xs avatar, the writer's name in semibold ink, then middot-separated metadata in metadata ink. Headlines underline on hover (2–3px).

### Responses
Responses are letters: serif text first, then the writer and date below it, divided by soft rules. Deleting your own response is a quiet text action at the far right of its line, turning red only on hover.

### Destructive actions
Deleting a story lives in its own box at the very end of the article, separated by deliberate space from the action bar, with a sentence saying what is lost, and goes through a confirmation dialog whose destructive button is again outlined red beside an outline Cancel.

### Avatar
A square portrait. When there is no picture, or it fails to load, the writer's initials are set in the condensed headline face, newsprint on green.

### Toasts
Bottom centre, 4 seconds, raised sheet with a 1px rule border, square, Archivo, the toast shadow. Success icons in green, error icons in red.

### Ways In (logged out)
- **Two doors, every page.** Log in (a band link) and Sign up (outlined) sit at the top right of the band on every page, the front page included. Under 360px, outside the front page, the menu carries Log in.
- **Say when, before the wall.** The front-page band says it plainly: anyone can read; writing, liking, responding and following need an account. The sign-up page repeats it.
- **Where a story can be acted on.** The lead has the full action line (Like, Respond, Share). A row's byline makes its like count a button (heart, count) and its response count a link to the thread, so every story on the front page can be liked without a second line of controls. Briefs carry no actions.
- **Coverless lead.** A lead with no picture prints its opening (about 60 words) and "Continue reading" beside the rail at `lg`, so its column doesn't end far above the rail. Not on phones, where nothing sits beside it.
- **One way to each place.** The folio offers Search only when the header has no search box (logged out, front page). Choosing All is how to leave a section; there is no separate "Clear section". The theme switch shows its word ("Dark" / "Light") from `lg`, an icon alone below.
- **Locked actions stay live.** Like, Respond and Follow are never disabled for a logged-out reader. Tapping one raises a single prompt, "Log in or create an account to …", with both links. It takes keyboard focus, stays until closed, and goes when the reader leaves the page. Never a dead-end "Log in to …" toast, and never a hover-only tooltip.
- **A writer's door opens on sign-up.** Logged out, every "Write a story" leads to sign-up ("Write your first story"), which says what the editor offers. Creating the account logs the writer straight in and lands them in the editor under "Your first story". Nobody new is greeted with "Welcome back" or asked to log in twice.
- **Forms state the server's rules.** A field never accepts what the server will refuse: the password hint and check match the server exactly.
- **The front page keeps its place.** Section, sort and page live in the address (`/?section=Travel&sort=popular&page=2`), so Back, bookmarks and shared links return to the same view. A new section or sort is a history entry; turning a page replaces it.
- **A share counts once it has happened.** The share sheet or link copy comes first; the share is recorded only when it succeeds, never when the reader closes the sheet.
- **Always come back.** Every way in carries the page the reader was on, and log-in returns them there. The log-in page says so when there is somewhere to return to.

## Motion

Motion on StoryNest is quick and quiet. It shows what changed and never decorates. Nothing animates when a page arrives.

- **One ease.** Arrivals use `--ease-settle` (cubic-bezier(0.16, 1, 0.3, 1)): a fast start and a long settle. Exits are instant.
- **The section block** is the one authored moment. A green block slides under the chosen section, the way type slides along the composing stick (320ms). It is a paper-on-green copy of the tab labels clipped to the chosen tab, so text under the block is always paper and text off it always ink, at every point of the move. When the tabs overflow, the row scrolls (never the page) until the chosen tab clears the fade at its end; the fade and its padding appear only when the tabs really overflow.
- **Between editions** the feed stays on the page. If the next section or sort takes longer than 100ms, the stories dim to 40% (120ms); when the new ones land they fade back up (220ms). A quick answer never dims anything. The skeleton is only for the very first load.
- **Nothing nudges sideways.** The page reserves its scrollbar gutter, the folio line sits on fixed columns, and the like label reserves the width of "1 like".
- **Liking** swells the heart once (280ms) when the reader turns a like on. It never plays on load or on unlike.
- **Dialogs** fade the scrim in (200ms) and settle the sheet up 10px (260ms). **Menus** drop 6px from their control (160ms).
- **Hover and focus** are colour only, at 150ms.
- **Reduced motion** keeps every state change and drops the travel: the block jumps, the heart fills without swelling, dialogs and menus fade without moving, and the feed still dims.
- **Don't** add scroll reveals, staggered lists, hover lifts or page-load sequences. A reader should never wait for motion.

## Do's and Don'ts

### Do:
- **Do** put pressroom green only on the masthead band, the active section, section flags, links, tags, focus, liked/shared state and the primary action.
- **Do** use the fixed band inks (`band-newsprint`, `band-blackink`) for anything printed on the green band, so it doesn't flip at night.
- **Do** keep every corner square (0) and every story flat on the paper, separated by 1px soft rules or 1–3px ink rules.
- **Do** open every page on a 1px ink rule, and put a folio on it when it says something the heading doesn't.
- **Do** write counts as words ("12 likes", "1 response") and only when the count is above zero; at zero, show the verb ("Like", "Respond").
- **Do** outline destructive actions in red, set them apart from the main actions by space, say what will be lost, and confirm in a dialog.
- **Do** show state with a mark as well as a colour: a filled heart, a reversed tab, a 3px underline, an alert icon beside an error.
- **Do** write copy to people as writers and readers, warmly and plainly: "Welcome back", "This page isn’t in the paper", "Every paper starts with someone’s first story."
- **Do** write toasts as a short past-tense fact on success ("Response posted", "Story deleted", "Link copied. Paste it anywhere to share the story.") and, on failure, what didn't happen plus what to do: "Couldn’t post your response. Try again." Use the curly apostrophe.
- **Do** keep tap targets at least 44px for primary controls.

### Don't:
- **Don't** add a second accent colour or use green as a background wash outside the band, flags and active tab.
- **Don't** use `paper` or `ink` tokens on the green band.
- **Don't** round corners, and don't put shadows, card boxes or hover lifts on stories.
- **Don't** use a filled red button at rest, or place a delete next to the main action.
- **Don't** put eyebrows, kickers or small label lines above headings. The folio is the only running label; the reversed category flag is the only thing that sits directly above a story headline.
- **Don't** show zero counts ("0 likes") or bare numerals beside icons; a count is a number and a noun.
- **Don't** invent community size, activity numbers, featured writers or quotes in copy.
- **Don't** call people "users" or "creators" in copy, and don't use marketing language or exclamation marks in toasts.
- **Don't** use serif for interface text, or the condensed grotesk for long reading text.

## Known Gaps

- **Fallback faces.** `index.css` declares metric-matched stand-ins (Source Serif Fallback on Georgia, Archivo Fallback and Archivo Condensed Fallback on Arial) that show only until the web fonts load. They are not part of the type system and should never be named in a component; the measured values are in the comment above them.
- **Back to the feed.** Back from a story returns to the same section, sort and page (they live in the address), but at the top of the list, because the feed is fetched again; the exact scroll position is not restored.

- **Unhandtuned surfaces.** The Markdown editor (its Write/Preview tabs and help panel) and the edit-profile picture and background controls received the token codemod but no hand-tuning. Bring them up to this system before treating them as reference.
