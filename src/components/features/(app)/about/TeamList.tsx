import { TeamMember } from "@/types/app";
import { SimpleGrid, Stack, Title } from "@mantine/core";
import { TeamCard } from "./TeamCard";

export function TeamList({ team }: { team: TeamMember[] }) {
  return (
    <Stack gap="md" p={{ base: "md", sm: 0 }}>
      <Title order={2}>Nossa Equipe</Title>

      <SimpleGrid cols={{ base: 1, xs: 2 }}>
        {team.map((member) => (
          <TeamCard member={member} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
