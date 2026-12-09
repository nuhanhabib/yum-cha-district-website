// Only allow redirects back into this site (blocks "//evil.com" and full URLs)
export function safeNext(next, fallback = "/profile") {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\")
    ? next
    : fallback;
}
