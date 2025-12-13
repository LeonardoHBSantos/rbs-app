import { Title, Stack } from "@mantine/core";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { RadioInfo } from "@/types/app";
import { notFound } from "next/navigation";
import { SettingsForm } from "@/components/features/(admin)/settings/SettingsForm";

export const revalidate = 0; // Dinâmico

export default async function SettingsAdminPage() {
  // Usamos o createClient dinâmico aqui para garantir que
  // estamos pegando os dados mais recentes após uma atualização.
  const supabase = await createClient();

  const { data } = await supabase
    .from("app_settings")
    .select("*")
    .eq("id", 1)
    .single();

  if (!data) {
    // Isso não deve acontecer se o DB foi semeado, mas é uma boa prática
    notFound();
  }

  const settings: RadioInfo = toCamelCase(data);

  return (
    <Stack>
      <Title order={1}>Configurações da Rádio</Title>
      <SettingsForm settings={settings} />
    </Stack>
  );
}
