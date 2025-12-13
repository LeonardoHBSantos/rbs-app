"use client";

import { Raffle } from "@/types/app";
import { Paper, Stack, Text, Group, ThemeIcon, Button } from "@mantine/core";
import { Gift, Calendar, Users, Trophy } from "lucide-react";

interface RaffleCardProps {
  raffle: Raffle;
}

export function RaffleCard({ raffle }: RaffleCardProps) {
  const isFinished = !!raffle.winnerNameFallback;

  const formattedDate = raffle.endDate
    ? new Date(raffle.endDate).toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
      })
    : null;

  return (
    <Paper p="lg" radius="lg" withBorder shadow="sm">
      <Stack gap="md">
        <Group>
          <ThemeIcon variant="gradient" size={48} radius="md">
            <Gift size={24} />
          </ThemeIcon>
          <Stack gap={0}>
            <Text fw={500}>{raffle.title}</Text>
            <Text size="sm" c="dimmed">
              {raffle.description}
            </Text>
          </Stack>
        </Group>

        {isFinished ? (
          <Group>
            <ThemeIcon variant="light" color="yellow" radius="xl" size="lg">
              <Trophy size={20} />
            </ThemeIcon>
            <Text size="sm">
              Ganhador:{" "}
              <Text span fw={500}>
                {raffle.winnerNameFallback}
              </Text>
            </Text>
          </Group>
        ) : (
          // Estado Ativo
          <>
            <Group justify="space-between">
              <Group gap="xs" c="dimmed">
                <Calendar size={16} />
                <Text size="sm">Até {formattedDate || "data indefinida"}</Text>
              </Group>
              <Group gap="xs" c="dimmed">
                <Users size={16} />
                <Text size="sm">Participando</Text>
              </Group>
            </Group>
            <Button
              variant="gradient"
              gradient={{ from: "primary", to: "blue.5" }}
              fullWidth
              size="md"
              radius="lg"
            >
              Participar Agora
            </Button>
          </>
        )}
      </Stack>
    </Paper>
  );
}
