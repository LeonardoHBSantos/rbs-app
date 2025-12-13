import { createStaticClient } from "@/lib/supabase/static";
import { RafflePreviewCard } from "./RafflePreviewCard";
import { Button, Group, Stack, Title, Text } from "@mantine/core";
import { toCamelCase } from "@/utils/caseConverter";
import { Raffle } from "@/types/app";

export async function RafflesSection() {
  const supabase = await createStaticClient();

  const { data } = await supabase
    .from("raffles")
    .select("title, description")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  const raffles: Raffle[] = toCamelCase(data);

  return (
    <Stack gap="sm">
      <Group justify="space-between" px={12}>
        <Title order={2}>Sorteios</Title>
        <Button
          component="a"
          href="/news"
          variant="transparent"
          size="xs"
          c="dimmed"
          pr={0}
        >
          Ver todos
        </Button>
      </Group>
      {raffles?.length === 0 ? (
        <Text>Nenhum sorteio aberto</Text>
      ) : (
        raffles?.map((raffle) => (
          <RafflePreviewCard raffle={raffle} key={raffle.title} />
        ))
      )}
    </Stack>
  );
}
