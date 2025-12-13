import { TeamListClient } from "@/components/features/(admin)/team/TeamList";
import { createClient } from "@/lib/supabase/server";
import { TeamMember } from "@/types/app";
import { toCamelCase } from "@/utils/caseConverter";

export const revalidate = 0; // Dinâmico

export default async function TeamAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("team_members")
    .select("*")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  const members: TeamMember[] = data ? toCamelCase(data) : [];

  return <TeamListClient members={members} />;
}
