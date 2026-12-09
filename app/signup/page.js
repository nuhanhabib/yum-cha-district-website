import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/AuthForms";
import { getSession } from "@/lib/auth";
import { safeNext } from "@/lib/url";

export const metadata = { title: "Create an account", robots: { index: false } };

export default async function SignupPage({ searchParams }) {
  const next = safeNext((await searchParams).next, "");
  if (await getSession()) redirect(next || "/profile");

  return (
    <AuthShell
      title="Pull up"
      accent="a chair."
      lead="Make an account and we'll remember what you love."
      perks={["Save tables and reload them in one tap", "Heart your favourite dishes", "Set your usual branch"]}
    >
      <SignupForm next={next} />
    </AuthShell>
  );
}
