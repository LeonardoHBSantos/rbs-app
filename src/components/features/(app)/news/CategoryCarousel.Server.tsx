// src/components/features/news/CategoryCarousel.tsx
import { createClient } from "@/lib/supabase/server";
import { CategoryCarouselClient } from "./CategoryCarousel.Client";
import { toCamelCase } from "@/utils/caseConverter";
import { Category } from "@/types/app";

export async function CategoryCarousel() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("categories")
    .select("id, label, color")
    .order("id");

  const categories: Category[] = toCamelCase(data);

  return <CategoryCarouselClient categories={categories} />;
}
