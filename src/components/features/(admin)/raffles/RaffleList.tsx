"use client";

import {
  Title,
  Stack,
  Button,
  Table,
  Group,
  ActionIcon,
  Text,
  Badge,
  Paper,
} from "@mantine/core";
import { IconEdit, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Raffle } from "@/types/app";
import { DeleteRaffleButton } from "./DeleteRaffleButton";
import { EmptyState } from "@/components/ui";
import { Gift } from "lucide-react";

export function RaffleList({ raffles }: { raffles: Raffle[] }) {
  return (
    <Stack gap="lg">
      <Group justify="space-between" align="center">
        <Title order={2}>Gerenciar Sorteios</Title>
        <Button
          component={Link}
          href="/admin/raffles/new"
          leftSection={<IconPlus size={18} />}
          radius="sm"
        >
          Novo Sorteio
        </Button>
      </Group>

      {raffles.length === 0 ? (
        <Paper p="xl" radius="md" withBorder>
          <EmptyState
            icon={Gift}
            title="Nenhum sorteio cadastrado"
            description="Crie sorteios para engajar seus ouvintes."
          />
        </Paper>
      ) : (
        <Paper radius="md" withBorder style={{ overflow: "hidden" }}>
          <Table highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Título</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Data Término</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {raffles.map((raffle) => (
                <Table.Tr key={raffle.id}>
                  <Table.Td>
                    <Text fw={500} size="sm">{raffle.title}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge
                      color={raffle.status === "active" ? "green" : "gray"}
                      radius="sm"
                      variant="light"
                    >
                      {raffle.status === "active" ? "Ativo" : "Encerrado"}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {raffle.endDate
                        ? new Date(raffle.endDate).toLocaleDateString("pt-BR")
                        : "N/D"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs" justify="flex-end">
                      <ActionIcon
                        component={Link}
                        href={`/admin/raffles/${raffle.id}/edit`}
                        variant="light"
                        radius="sm"
                        size="lg"
                        aria-label="Editar"
                      >
                        <IconEdit size={18} />
                      </ActionIcon>
                      <DeleteRaffleButton
                        id={raffle.id}
                        imageUrl={raffle.imageUrl}
                      />
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Paper>
      )}
    </Stack>
  );
}