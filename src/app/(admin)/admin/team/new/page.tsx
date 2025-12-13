import { TeamMemberForm } from "@/components/features/(admin)/team/TeamMemberForm";
import { Title, Stack } from "@mantine/core";

export default function NewTeamMemberPage() {
  return (
    <Stack>
      <Title order={2}>Adicionar Novo Membro</Title>
      <TeamMemberForm />
    </Stack>
  );
}
