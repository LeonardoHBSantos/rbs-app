// app/news/[id]/page.tsx
import { ArticleDetail } from "@/components/features/(app)/news/ArticleDetail";
import { createStaticClient } from "@/lib/supabase/static";
import { toCamelCase } from "@/utils/caseConverter";
import { notFound } from "next/navigation";

interface NewsArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function NewsArticlePage({
  params,
}: NewsArticlePageProps) {
  const supabase = await createStaticClient();
  const { id } = await params;

  const { data: article } = await supabase
    .from("news_articles")
    .select(
      `
      id,
      title,
      excerpt,
      image_url,
      author_name_fallback,
      created_at,
      content,
      category:categories ( label, color )
    `
    )
    .eq("id", id)
    .single();

  if (!article) {
    notFound();
  }

  return <ArticleDetail article={toCamelCase(article)} />;
}
