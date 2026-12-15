// Resolves a file placed in /public (e.g. "profile.jpg") so it works both
// locally and on GitHub Pages. Full URLs (https://...) are returned as-is.
export function asset(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return import.meta.env.BASE_URL + path.replace(/^\.?\//, "");
}

// Builds initials from a name: "Nabil Khan" -> "NK"
export function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join("");
}
