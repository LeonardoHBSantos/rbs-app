import { Stack, Title, Text, SimpleGrid } from "@mantine/core"; // 1. Importar SimpleGrid
import { RaffleCard } from "./RaffleCard";
import { createStaticClient } from "@/lib/supabase/static";
import { Raffle } from "@/types/app";
import { toCamelCase } from "@/utils/caseConverter";

interface RafflesListProps {
  status: "active" | "finished";
  title: string;
}

export async function RafflesList({ status, title }: RafflesListProps) {
  const supabase = await createStaticClient();

  const { data } = await supabase
    .from("raffles")
    .select("id, title, description, end_date, winner_name_fallback")
    .eq("status", status)
    .order("created_at", { ascending: false });

  const raffles: Raffle[] = toCamelCase(data);

  return (
    <Stack gap="md" p={{ base: "md", sm: 0 }}>
      <Title order={2}>{title}</Title>

      {raffles.length === 0 ? (
        <Text>Nenhum sorteio encontrado.</Text>
      ) : (
        // 2. Substituir Stack por SimpleGrid
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
          {raffles.map((raffle) => (
            <RaffleCard key={raffle.id} raffle={raffle} />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
}
