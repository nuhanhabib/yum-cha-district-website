import { categories, menu } from "@/data/menu";

/**
 * Single place the pages read the menu from.
 * Right now it returns the local data file; once the admin dashboard is in,
 * this will read from MongoDB and fall back to the file if the DB is empty/unavailable.
 */
export async function getMenu() {
  return { categories, items: menu };
}
