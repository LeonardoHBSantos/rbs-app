import { Title, Stack } from "@mantine/core";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { notFound } from "next/navigation";
import { ScheduledLive } from "@/types/app";
import { LiveForm } from "@/components/features/(admin)/lives/LiveForm";

export default async function EditLivePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("lives")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) {
    notFound();
  }

  const live: ScheduledLive = toCamelCase(data);

  return (
    <Stack>
      <Title order={2}>Editar Live</Title>
      <LiveForm live={live} />
    </Stack>
  );
}
