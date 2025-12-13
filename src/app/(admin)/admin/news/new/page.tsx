import { Title, Stack } from "@mantine/core";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { Category } from "@/types/app";
import { NewsForm } from "@/components/features/(admin)/news/NewsForm";

export default async function NewNewsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*");
  const categories: Category[] = data ? toCamelCase(data) : [];

  return (
    <Stack>
      <Title order={2}>Criar Nova Notícia</Title>
      <NewsForm categories={categories} />
    </Stack>
  );
}
