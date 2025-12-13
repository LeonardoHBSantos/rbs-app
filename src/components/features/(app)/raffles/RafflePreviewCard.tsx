// src/components/features/home/RafflePreviewCard.tsx
"use client";

import { Paper, Group, Text, Stack } from "@mantine/core";
import { Gift } from "lucide-react";
import Link from "next/link";

type Raffle = {
  title: string | null;
  description: string | null;
};

interface RafflePreviewCardProps {
  raffle: Raffle;
}

export function RafflePreviewCard({ raffle }: RafflePreviewCardProps) {
  return (
    <Paper
      component={Link}
      href="/raffles"
      p="lg"
      radius="lg"
      shadow="sm"
      variant="gradient"
      style={{ textDecoration: "none" }}
    >
      <Group>
        <Gift size={24} />
        <Stack gap={0}>
          <Text fw={500} size="lg">
            {raffle.title}
          </Text>
          <Text size="sm">{raffle.description}</Text>
        </Stack>
      </Group>
    </Paper>
  );
}
