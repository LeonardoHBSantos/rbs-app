// app/page.tsx
import { Stack } from "@mantine/core";
import { Suspense } from "react";
import {
  AdCarouselSkeleton,
  NewsPreviewSkeleton,
  RafflePreviewSkeleton,
} from "@/components/features/(app)/home/skeletons";
import { AdCarousel } from "@/components/features/(app)/home/AdCarousel.Server";
import { NewsSection } from "@/components/features/(app)/news/NewsSection";
import { RafflesSection } from "@/components/features/(app)/raffles/RafflesSection";

export default function HomePage() {
  return (
    <Stack gap="md">
      <Suspense fallback={<AdCarouselSkeleton />}>
        <AdCarousel />
      </Suspense>

      <Suspense
        fallback={
          <Stack>
            <NewsPreviewSkeleton />
            <NewsPreviewSkeleton />
            <NewsPreviewSkeleton />
          </Stack>
        }
      >
        <NewsSection categoryId={1} title="Últimas Notícias" />
      </Suspense>

      <Suspense fallback={<RafflePreviewSkeleton />}>
        <RafflesSection />
      </Suspense>
    </Stack>
  );
}
