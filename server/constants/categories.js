// Single source of truth for post categories.
// The model enum, request validation and the GET /content/categories
// endpoint (which the client reads) all use this list.
const CATEGORIES = [
  "Technology",
  "Travel",
  "Food",
  "Lifestyle",
  "Health",
  "Business",
  "Art",
  "Science",
  "Other",
];

module.exports = { CATEGORIES };
