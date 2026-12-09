import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import connectDB from "./db";
import User from "@/models/User";
import { SESSION_COOKIE, signSession, verifySession, cookieOptions } from "./session";

export const hashPassword = (pw) => bcrypt.hash(pw, 12);
export const checkPassword = (pw, hash) => bcrypt.compare(pw, hash);

export async function startSession(user) {
  const token = await signSession({ id: user._id, name: user.name, role: user.role });
  (await cookies()).set(SESSION_COOKIE, token, cookieOptions);
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Who's logged in, from the cookie only (cheap — used by the navbar on every page). */
export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySession(token);
}

/** Full user record from the database, as a plain object. null if logged out. */
export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  try {
    await connectDB();
    const u = await User.findById(session.id).lean();
    if (!u) return null;
    return {
      id: String(u._id),
      name: u.name,
      email: u.email,
      phone: u.phone || "",
      favoriteBranch: u.favoriteBranch || "gulshan",
      favorites: u.favorites || [],
      role: u.role,
      createdAt: u.createdAt?.toISOString() ?? null,
      savedTables: (u.savedTables || []).map((t) => ({
        id: String(t._id),
        name: t.name,
        guests: t.guests,
        branch: t.branch,
        lines: t.lines.map((l) => ({ slug: l.slug, qty: l.qty })),
        total: t.total,
        createdAt: t.createdAt?.toISOString() ?? null,
      })),
    };
  } catch (err) {
    console.error("getCurrentUser failed:", err.message);
    return null;
  }
}

/** For protected pages: returns the user or sends them to /login. */
export async function requireUser(next = "/profile") {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}
