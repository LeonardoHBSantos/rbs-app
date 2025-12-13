import { Title, Stack } from "@mantine/core";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { notFound } from "next/navigation";
import { TeamMember } from "@/types/app";
import { TeamMemberForm } from "@/components/features/(admin)/team/TeamMemberForm";

export default async function EditTeamMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("team_members")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) {
    notFound();
  }

  const member: TeamMember = toCamelCase(data);

  return (
    <Stack>
      <Title order={2}>Editar Membro da Equipe</Title>
      <TeamMemberForm member={member} />
    </Stack>
  );
}
