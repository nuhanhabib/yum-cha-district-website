"use server";

import { headers } from "next/headers";
import { validateBooking, formatDate, formatTime } from "@/lib/booking";
import { mailConfigured, sendMail } from "@/lib/mailer";
import site from "@/lib/site";

// Simple per-IP limit so the form can't be spammed (resets when the server restarts)
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const ref = () => "YC-" + Math.random().toString(36).slice(2, 6).toUpperCase();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function requestBooking(_prev, formData) {
  // bots fill in every field, people never see this one
  if (formData.get("company")) return { ok: true, ref: ref() };

  const input = Object.fromEntries(["name", "phone", "email", "guests", "branch", "date", "time"].map((k) => [k, formData.get(k)]));
  const { data, errors } = validateBooking(input);
  if (Object.keys(errors).length) return { errors, values: input };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (tooMany(ip)) return { error: "Too many requests. Please call us instead.", values: input };

  const branch = site.branches.find((b) => b.id === data.branch);
  const code = ref();
  const when = `${formatDate(data.date)} at ${formatTime(data.time)}`;

  const rows = [
    ["Reference", code],
    ["Branch", branch.name],
    ["When", when],
    ["Guests", data.guests],
    ["Name", data.name],
    ["Phone", data.phone || "—"],
    ["Email", data.email || "—"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif;color:#5a0f1c">New table request</h2>
<table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#777">${k}</td><td style="padding:6px 0"><b>${esc(v)}</b></td></tr>`)
    .join("")}</table>`;

  if (!mailConfigured()) {
    // No email set up yet: fine while developing, not in production
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n[booking request]\n${text}\n`);
      return { ok: true, ref: code, summary: { ...data, branchName: branch.name, when } };
    }
    console.error("Booking received but SMTP is not configured:\n" + text);
    return { error: `Online booking isn't available right now. Please call ${branch.phoneDisplay}.`, values: input };
  }

  try {
    await sendMail({
      to: process.env.BOOKING_EMAIL_TO || site.email,
      subject: `Table request ${code} · ${branch.name} · ${data.guests} guests · ${when}`,
      text,
      html,
      replyTo: data.email || undefined,
    });

    // copy for the guest, if they gave an email
    if (data.email) {
      await sendMail({
        to: data.email,
        subject: `We got your table request (${code}) — ${site.fullName}`,
        text: `Hi ${data.name},\n\nThanks! We've received your request for ${data.guests} at ${branch.name}, ${when}.\nWe'll get back to you shortly to confirm.\n\nReference: ${code}\nNeed to change something? Call ${branch.phoneDisplay}.\n\n— ${site.fullName}`,
      }).catch((e) => console.error("guest copy failed:", e.message));
    }
  } catch (err) {
    console.error("booking email failed:", err.message);
    return { error: `We couldn't send your request. Please call ${branch.phoneDisplay}.`, values: input };
  }

  return { ok: true, ref: code, summary: { ...data, branchName: branch.name, when } };
}
