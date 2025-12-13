import React from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { UserProfile } from "@/types/app";
import { AdminLayout } from "@/components/layout/AdminLayout";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  const { data: profileData } = await supabase
    .from("profiles")
    .select("full_name, avatar_url, role")
    .eq("id", user.id)
    .single();

  const profile: UserProfile | null = profileData
    ? toCamelCase(profileData)
    : null;

  if (profile?.role !== "admin" && profile?.role !== "editor") {
    redirect("/");
  }

  return <AdminLayout profile={profile}>{children}</AdminLayout>;
}
