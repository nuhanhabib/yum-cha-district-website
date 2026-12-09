import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";
import { getSession } from "@/lib/auth";
import { safeNext } from "@/lib/url";

export const metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }) {
  const next = safeNext((await searchParams).next, "");
  if (await getSession()) redirect(next || "/profile");

  return (
    <AuthShell title="Good to" accent="see you." lead="Your tables, favourites and branch — right where you left them.">
      <LoginForm next={next} />
    </AuthShell>
  );
}
