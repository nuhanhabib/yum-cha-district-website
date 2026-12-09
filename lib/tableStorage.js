// Shared between the table builder and the profile page ("load this table")
export const TABLE_KEY = "yc-table";

export function writeTable({ lines, guests, branch }) {
  try {
    const obj = Array.isArray(lines) ? Object.fromEntries(lines.map((l) => [l.slug, l.qty])) : lines;
    localStorage.setItem(TABLE_KEY, JSON.stringify({ lines: obj, guests, branch }));
    return true;
  } catch {
    return false;
  }
}

export function readTable() {
  try {
    return JSON.parse(localStorage.getItem(TABLE_KEY) || "null");
  } catch {
    return null;
  }
}
