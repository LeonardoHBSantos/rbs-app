"use client";
import { Skeleton, Stack, Grid, Paper, Group } from "@mantine/core";

export function AboutStatsSkeleton() {
  return (
    <Paper
      p={0}
      radius="lg"
      withBorder
      shadow="sm"
      style={{ overflow: "hidden" }}
    >
      <Skeleton height={128} />
      <Stack p="sm" gap="xs">
        <Skeleton height={16} width="80%" />
        <Skeleton height={14} width="60%" />
      </Stack>
    </Paper>
  );
}

export function TeamCardSkeleton() {
  return (
    <Paper
      p={0}
      radius="lg"
      withBorder
      shadow="sm"
      style={{ overflow: "hidden" }}
    >
      <Skeleton height={128} />
      <Stack p="sm" gap="xs">
        <Skeleton height={16} width="80%" />
        <Skeleton height={14} width="60%" />
      </Stack>
    </Paper>
  );
}
