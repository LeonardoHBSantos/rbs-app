import { Stack, Title, Text } from "@mantine/core";
import { Suspense } from "react";
import {
  CategoryCarouselSkeleton,
  NewsCardSkeleton,
} from "@/components/features/(app)/news/skeletons";
import { CategoryCarousel } from "@/components/features/(app)/news/CategoryCarousel.Server";
import { NewsSection } from "@/components/features/(app)/news/NewsSection";

export default function NewsPage() {
  const LATEST_ID = 1;
  const HIGHLIGHTS_ID = 2;
  const REGIONAL_ID = 3;

  return (
    <Stack gap="xl" p="md">
      <Suspense fallback={<CategoryCarouselSkeleton />}>
        <CategoryCarousel />
      </Suspense>

      <Suspense
        fallback={
          <Stack gap="md">
            <NewsCardSkeleton />
            <NewsCardSkeleton />
          </Stack>
        }
      >
        <NewsSection categoryId={LATEST_ID} title="Últimas Notícias" />
      </Suspense>

      <Suspense
        fallback={
          <Stack gap="md">
            <NewsCardSkeleton />
          </Stack>
        }
      >
        <NewsSection categoryId={HIGHLIGHTS_ID} title="Destaques da Semana" />
      </Suspense>

      <Suspense
        fallback={
          <Stack gap="md">
            <NewsCardSkeleton />
          </Stack>
        }
      >
        <NewsSection categoryId={REGIONAL_ID} title="Da Região" />
      </Suspense>
    </Stack>
  );
}
