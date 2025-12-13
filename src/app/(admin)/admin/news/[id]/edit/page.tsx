import { Title, Stack } from "@mantine/core";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { notFound } from "next/navigation";
import { Article, Category } from "@/types/app";
import { NewsForm } from "@/components/features/(admin)/news/NewsForm";

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [articleData, categoriesData] = await Promise.all([
    supabase
      .from("news_articles")
      .select("*, category:categories(id, label, color)")
      .eq("id", id)
      .single(),
    supabase.from("categories").select("*"),
  ]);

  if (!articleData.data) {
    notFound();
  }

  const article: Article = toCamelCase(articleData.data);
  const categories: Category[] = categoriesData.data
    ? toCamelCase(categoriesData.data)
    : [];

  return (
    <Stack>
      <Title order={2}>Editar Notícia</Title>
      <NewsForm article={article} categories={categories} />
    </Stack>
  );
}
