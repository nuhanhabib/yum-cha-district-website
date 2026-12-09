"use server";

import { redirect } from "next/navigation";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { hashPassword, checkPassword, startSession, endSession } from "@/lib/auth";
import { safeNext } from "@/lib/url";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signup(_prev, formData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const next = safeNext(formData.get("next"));
  const values = { name, email };

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "That email doesn't look right.";
  if (password.length < 8) errors.password = "Use at least 8 characters.";
  if (Object.keys(errors).length) return { errors, values };

  try {
    await connectDB();
    if (await User.exists({ email })) {
      return { errors: { email: "An account with this email already exists. Try signing in." }, values };
    }
    const user = await User.create({ name, email, passwordHash: await hashPassword(password), lastLoginAt: new Date() });
    await startSession(user);
  } catch (err) {
    console.error("signup failed:", err.message);
    return { error: "Something went wrong on our side. Please try again.", values };
  }
  redirect(next);
}

export async function login(_prev, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const next = safeNext(formData.get("next"));
  const values = { email };

  if (!email || !password) return { error: "Enter your email and password.", values };

  try {
    await connectDB();
    const user = await User.findOne({ email }).select("+passwordHash");
    // same message either way, so we don't reveal which emails have accounts
    if (!user || !(await checkPassword(password, user.passwordHash))) {
      return { error: "Email or password is incorrect.", values };
    }
    user.lastLoginAt = new Date();
    await user.save();
    await startSession(user);
  } catch (err) {
    console.error("login failed:", err.message);
    return { error: "Something went wrong on our side. Please try again.", values };
  }
  redirect(next);
}

export async function logout() {
  await endSession();
  redirect("/");
}
