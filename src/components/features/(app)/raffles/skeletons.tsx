// src/components/features/raffles/skeletons.tsx
"use client";

import { Skeleton, Stack, Grid, Paper, Group } from "@mantine/core";

/** Esqueleto para os cards de estatística */
export function RaffleStatsSkeleton() {
  return (
    <Grid>
      <Grid.Col span={6}>
        <Paper p="md" radius="lg" withBorder>
          <Stack gap="xs">
            <Skeleton height={24} width={24} radius="md" />
            <Skeleton height={28} width="50%" />
            <Skeleton height={16} width="80%" />
          </Stack>
        </Paper>
      </Grid.Col>
      <Grid.Col span={6}>
        <Paper p="md" radius="lg" withBorder>
          <Stack gap="xs">
            <Skeleton height={24} width={24} radius="md" />
            <Skeleton height={28} width="50%" />
            <Skeleton height={16} width="80%" />
          </Stack>
        </Paper>
      </Grid.Col>
    </Grid>
  );
}

/** Esqueleto para um card de sorteio */
export function RaffleCardSkeleton() {
  return (
    <Paper p="lg" radius="lg" withBorder shadow="sm">
      <Stack gap="md">
        <Group>
          <Skeleton height={48} width={48} radius="md" />
          <Stack gap="xs">
            <Skeleton height={16} width={200} />
            <Skeleton height={14} width={150} />
          </Stack>
        </Group>
        <Skeleton height={38} radius="lg" />
      </Stack>
    </Paper>
  );
}
