// src/components/features/news/skeletons.tsx
"use client";

import { Skeleton, Stack, Group, Paper, Box } from "@mantine/core";

/** Esqueleto para o Carrossel de Categorias */
export function CategoryCarouselSkeleton() {
  return (
    <Group py="xs" gap="sm">
      <Skeleton height={32} width={120} radius="xl" />
      <Skeleton height={32} width={100} radius="xl" />
      <Skeleton height={32} width={110} radius="xl" />
      <Skeleton height={32} width={90} radius="xl" />
    </Group>
  );
}

/** Esqueleto para um Card de Notícia */
export function NewsCardSkeleton() {
  return (
    <Paper
      p={0}
      radius="lg"
      withBorder
      shadow="sm"
      style={{ overflow: "hidden" }}
    >
      <Skeleton height={160} />
      <Stack p="md" gap="sm">
        <Skeleton height={20} width="80%" />
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="90%" />
        <Group gap="md" mt="xs">
          <Skeleton height={14} width={70} />
          <Skeleton height={14} width={70} />
        </Group>
      </Stack>
    </Paper>
  );
}
