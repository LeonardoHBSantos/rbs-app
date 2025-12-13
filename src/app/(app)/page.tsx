// app/page.tsx
import { Stack } from "@mantine/core";
import { Suspense } from "react";
import {
  AdCarouselSkeleton,
  LivePreviewSkeleton,
  NewsPreviewSkeleton,
  RafflePreviewSkeleton,
} from "@/components/features/(app)/home/skeletons";
import { AdCarousel } from "@/components/features/(app)/home/AdCarousel.Server";
import { LiveSection } from "@/components/features/(app)/live/LiveSection";
import { NewsSection } from "@/components/features/(app)/news/NewsSection";
import { RafflesSection } from "@/components/features/(app)/raffles/RafflesSection";

export default function HomePage() {
  return (
    <Stack gap="md">
      <Suspense fallback={<AdCarouselSkeleton />}>
        <AdCarousel />
      </Suspense>

      <Suspense fallback={<LivePreviewSkeleton />}>
        <LiveSection />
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
