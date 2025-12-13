import { createClient } from "@/lib/supabase/server";
import { Article, Category } from "@/types/app";
import { toCamelCase } from "@/utils/caseConverter";
import { NewsPageClient } from "../../../../components/features/(admin)/news/NewsPage";

export const revalidate = 0;

export default async function NewsAdminPage() {
  const supabase = await createClient();

  const [newsData, categoriesData] = await Promise.all([
    supabase
      .from("news_articles")
      .select("*, category:categories(label, color)")
      .order("created_at", { ascending: false }),
    supabase.from("categories").select("*").order("label", { ascending: true }),
  ]);

  const news: Article[] = newsData.data ? toCamelCase(newsData.data) : [];
  const categories: Category[] = categoriesData.data
    ? toCamelCase(categoriesData.data)
    : [];

  return <NewsPageClient news={news} categories={categories} />;
}
