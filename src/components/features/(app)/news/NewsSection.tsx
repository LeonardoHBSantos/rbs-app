import { Stack, Title, Text, SimpleGrid } from "@mantine/core"; // 1. Importar SimpleGrid
import { NewsCard } from "./NewsCard";
import { createStaticClient } from "@/lib/supabase/static";
import { News } from "@/types/app";
import { toCamelCase } from "@/utils/caseConverter";
import { DbNewsArticle } from "@/types/database";

interface NewsSectionProps {
  categoryId: number;
  title: string;
}

export async function NewsSection({ categoryId, title }: NewsSectionProps) {
  const supabase = await createStaticClient();

  const { data } = await supabase
    .from("news_articles")
    .select(
      `
      id,
      title,
      excerpt,
      image_url,
      author_name_fallback,
      created_at,
      category:categories ( label, color )
    `
    )
    .eq("category_id", categoryId)
    .order("created_at", { ascending: false })
    .limit(5);

  const news: News[] =
    data?.map((notice: DbNewsArticle) => toCamelCase(notice)) || [];

  if (news.length === 0) {
    return null;
  }

  return (
    <Stack gap="md" id={`category-${categoryId}`}>
      <Title order={2} ml={12}>
        {title}
      </Title>

      {/* 2. Substituir Stack por SimpleGrid */}
      <SimpleGrid
        cols={{ base: 1, sm: 2, lg: 3 }}
        spacing="md"
        p={{ base: "md", sm: 0 }}
      >
        {news?.map((news) => (
          <NewsCard key={news.id} news={news} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
