import { HostDetailClient } from "@/components/features/(app)/host/HostDetail";
import { notFound } from "next/navigation";
import { toCamelCase } from "@/utils/caseConverter";
import { createClient } from "@/lib/supabase/server";

export default async function HostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("team_members")
    .select(
      "name, image_url, birth_date, favorite_music, biography, programs, schedule_info, social_instagram, audio_clip_url, quote"
    )
    .eq("slug", slug)
    .single();

  if (!profile) notFound();

  return <HostDetailClient profile={toCamelCase(profile)} />;
}
