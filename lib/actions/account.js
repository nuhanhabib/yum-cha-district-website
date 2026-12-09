"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { getSession, checkPassword, hashPassword, startSession, endSession } from "@/lib/auth";
import { menu } from "@/data/menu";
import site from "@/lib/site";

async function me(withPassword = false) {
  const session = await getSession();
  if (!session) return null;
  await connectDB();
  const q = User.findById(session.id);
  return withPassword ? q.select("+passwordHash") : q;
}

export async function updateProfile(_prev, formData) {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const favoriteBranch = String(formData.get("favoriteBranch") || "");

  if (name.length < 2) return { error: "Please enter your name." };
  if (phone && !/^\+?[0-9\s-]{6,20}$/.test(phone)) return { error: "That phone number doesn't look right." };
  if (!site.branches.some((b) => b.id === favoriteBranch)) return { error: "Pick a branch." };

  try {
    const user = await me();
    if (!user) return { error: "Please sign in again." };
    const nameChanged = user.name !== name;
    Object.assign(user, { name, phone, favoriteBranch });
    await user.save();
    if (nameChanged) await startSession(user); // keep the name in the navbar in sync
  } catch (err) {
    console.error(err);
    return { error: "Couldn't save. Please try again." };
  }
  revalidatePath("/", "layout");
  return { ok: "Saved." };
}

export async function changePassword(_prev, formData) {
  const current = String(formData.get("current") || "");
  const next = String(formData.get("next") || "");
  if (next.length < 8) return { error: "New password needs at least 8 characters." };

  try {
    const user = await me(true);
    if (!user) return { error: "Please sign in again." };
    if (!(await checkPassword(current, user.passwordHash))) return { error: "Current password is incorrect." };
    user.passwordHash = await hashPassword(next);
    await user.save();
  } catch (err) {
    console.error(err);
    return { error: "Couldn't change password. Please try again." };
  }
  return { ok: "Password updated." };
}

export async function toggleFavorite(slug) {
  if (!menu.some((m) => m.slug === slug)) return { error: "Unknown dish." };
  const user = await me();
  if (!user) return { error: "signin" };
  const has = user.favorites.includes(slug);
  user.favorites = has ? user.favorites.filter((s) => s !== slug) : [...user.favorites, slug];
  await user.save();
  revalidatePath("/profile");
  return { favorites: user.favorites };
}

export async function saveTable({ name, guests, branch, lines }) {
  const user = await me();
  if (!user) return { error: "signin" };

  // never trust totals from the browser — rebuild from the menu
  const clean = (Array.isArray(lines) ? lines : [])
    .map((l) => ({ slug: String(l.slug), qty: Math.min(50, Math.max(1, parseInt(l.qty, 10) || 1)) }))
    .filter((l) => menu.some((m) => m.slug === l.slug));
  if (!clean.length) return { error: "Add some dishes first." };
  if (user.savedTables.length >= 20) return { error: "You can keep up to 20 saved tables. Delete one first." };

  const total = clean.reduce((s, l) => s + (menu.find((m) => m.slug === l.slug).price || 0) * l.qty, 0);
  user.savedTables.push({
    name: String(name || "").trim().slice(0, 60) || `Table for ${guests}`,
    guests: Math.min(20, Math.max(1, parseInt(guests, 10) || 2)),
    branch: site.branches.some((b) => b.id === branch) ? branch : "gulshan",
    lines: clean,
    total,
  });
  await user.save();
  revalidatePath("/profile");
  return { ok: true };
}

export async function deleteSavedTable(id) {
  const user = await me();
  if (!user) return { error: "signin" };
  user.savedTables = user.savedTables.filter((t) => String(t._id) !== String(id));
  await user.save();
  revalidatePath("/profile");
  return { ok: true };
}

export async function deleteAccount(_prev, formData) {
  const password = String(formData.get("password") || "");
  try {
    const user = await me(true);
    if (!user) return { error: "Please sign in again." };
    if (!(await checkPassword(password, user.passwordHash))) return { error: "Password is incorrect." };
    await User.deleteOne({ _id: user._id });
    await endSession();
  } catch (err) {
    console.error(err);
    return { error: "Couldn't delete the account. Please try again." };
  }
  redirect("/");
}
