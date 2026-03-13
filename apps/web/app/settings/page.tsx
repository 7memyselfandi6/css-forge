import { getAuthSession, getUserProfile } from "@/app/actions/components";
import SettingsClient from "./SettingsClient";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Settings | CSS-Forge",
};

export default async function SettingsPage() {
  const session = await getAuthSession();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const profile = await getUserProfile(session.user.id);

  if (!profile) {
    redirect("/auth/signin");
  }

  return (
    <SettingsClient 
      user={JSON.parse(JSON.stringify(profile))} 
    />
  );
}
