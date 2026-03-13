import { getAuthSession, getUserProfile } from "@/app/actions/components";
import ProfileClient from "./ProfileClient";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Profile | CSS-Forge",
};

export default async function ProfilePage() {
  const session = await getAuthSession();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const profile = await getUserProfile(session.user.id);

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-slate-500 font-geist-mono uppercase tracking-widest">Profile not found</p>
      </div>
    );
  }

  return (
    <ProfileClient 
      user={JSON.parse(JSON.stringify(profile))} 
      isAdmin={profile.role === "ADMIN"} 
    />
  );
}
