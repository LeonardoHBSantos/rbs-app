import { Title, Stack } from "@mantine/core";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { Raffle } from "@/types/app";
import { notFound } from "next/navigation";
import { RaffleForm } from "@/components/features/(admin)/raffles/RaffleForm";

export default async function EditRafflePage({
  params,
}: {
  // A prop 'params' em si é uma Promise
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  console.log(params);

  const { data } = await supabase
    .from("raffles")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) {
    notFound();
  }

  const raffle: Raffle = toCamelCase(data);

  return (
    <Stack>
      <Title order={2}>Editar Sorteio</Title>
      <RaffleForm raffle={raffle} />
    </Stack>
  );
}
