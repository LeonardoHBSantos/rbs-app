import { Stack, Title, Text, Skeleton } from "@mantine/core";
import { Suspense } from "react";
import {
  RaffleStatsSkeleton,
  RaffleCardSkeleton,
} from "@/components/features/(app)/raffles/skeletons";
import { RafflesList } from "@/components/features/(app)/raffles/RafflesList";

export default function RafflesPage() {
  return (
    <Stack gap="lg" p="md">
      <Suspense
        fallback={
          <Stack>
            <Skeleton height={24} width={200} mb="md" />
            <RaffleCardSkeleton />
          </Stack>
        }
      >
        <RafflesList status="active" title="Sorteios Ativos" />
      </Suspense>

      <Suspense
        fallback={
          <Stack>
            <Skeleton height={24} width={200} mb="md" />
            <RaffleCardSkeleton />
          </Stack>
        }
      >
        <RafflesList status="finished" title="Sorteios Encerrados" />
      </Suspense>
    </Stack>
  );
}
