const sanitizeHtml = require("sanitize-html");

// Rich-text stories are stored as HTML from the editor and rendered as HTML,
// so anything a writer could use to run script in a reader's browser is
// removed before it is saved: script and style elements, event-handler
// attributes, and javascript: or data: URLs.
const STORY_HTML = {
  allowedTags: [
    "p", "br", "hr", "h1", "h2", "h3", "h4", "h5", "h6",
    "strong", "b", "em", "i", "u", "s", "strike", "sub", "sup", "mark",
    "blockquote", "pre", "code", "span",
    "ul", "ol", "li",
    "a", "img", "figure", "figcaption",
    "table", "thead", "tbody", "tr", "th", "td",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height"],
    "*": ["class"],
    th: ["colspan", "rowspan"],
    td: ["colspan", "rowspan"],
  },
  // Quill marks formatting with ql-* classes; keep those and drop the rest.
  allowedClasses: { "*": ["ql-*", "language-*"] },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesByTag: { img: ["http", "https"] },
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer nofollow" }),
  },
};

// Markdown stories are plain text: their raw HTML is cleaned when rendered
// (rehype-sanitize), and running them through an HTML sanitiser here would
// mangle code samples such as `<div>`.
const sanitizeStoryContent = (content, format) =>
  typeof content === "string" && format !== "markdown"
    ? sanitizeHtml(content, STORY_HTML)
    : content;

module.exports = { sanitizeStoryContent };
