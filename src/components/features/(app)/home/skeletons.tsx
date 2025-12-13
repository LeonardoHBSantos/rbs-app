// src/components/features/home/skeletons.tsx
"use client";

import { Skeleton, Stack, Group, Paper } from "@mantine/core";

/** Esqueleto para o Carrossel de Anúncios */
export function AdCarouselSkeleton() {
  return <Skeleton height={150} radius="md" />;
}

/** Esqueleto para o card "Ao Vivo" */
export function LivePreviewSkeleton() {
  return (
    <Paper p="md" radius="lg" withBorder>
      <Group justify="space-between">
        <Stack gap="xs">
          <Group gap="sm">
            <Skeleton height={16} width={16} radius="xl" />
            <Skeleton height={16} width={120} />
          </Group>
          <Skeleton height={14} width={150} ml={28} />
        </Stack>
        <Skeleton height={36} width={100} radius="lg" />
      </Group>
    </Paper>
  );
}

/** Esqueleto para um card de Notícia */
export function NewsPreviewSkeleton() {
  return (
    <Paper p="md" radius="lg" withBorder>
      <Group wrap="nowrap">
        <Skeleton height={64} width={64} radius="md" />
        <Stack gap="xs" style={{ flex: 1 }}>
          <Skeleton height={16} width="80%" />
          <Skeleton height={16} width="60%" />
          <Skeleton height={12} width="30%" mt="xs" />
        </Stack>
      </Group>
    </Paper>
  );
}

/** Esqueleto para o card de Sorteio */
export function RafflePreviewSkeleton() {
  return (
    <Paper p="lg" radius="lg" shadow="sm">
      <Group>
        <Skeleton height={48} width={48} radius="md" />
        <Stack gap="xs">
          <Skeleton height={20} width={200} />
          <Skeleton height={16} width={150} />
        </Stack>
      </Group>
    </Paper>
  );
}
