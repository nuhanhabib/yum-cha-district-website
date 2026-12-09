import { categories, menu } from "@/data/menu";

/** Single place the pages read the menu from (data/menu.js). */
export async function getMenu() {
  return { categories, items: menu };
}
