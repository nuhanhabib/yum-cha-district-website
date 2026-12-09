import ProfileView from "@/components/profile/ProfileView";
import { requireUser } from "@/lib/auth";
import { getMenu } from "@/lib/menu";

export const metadata = { title: "Your profile", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser("/profile");
  const { items } = await getMenu();
  return <ProfileView user={user} items={items} />;
}
