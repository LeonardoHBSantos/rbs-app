"use client";

import {
  Title,
  Stack,
  Tabs,
  Table,
  Group,
  ActionIcon,
  Text,
  Button,
  Image,
} from "@mantine/core";
import { IconEdit, IconTrash, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Program } from "@/types/app";
import { useTransition } from "react";
import { modals } from "@mantine/modals";

// Componente de botão de delete
function DeleteProgramButton({ id, imageUrl }: { id: number; imageUrl: string | null }) {
  const [isPending, startTransition] = useTransition();
  
  const openDeleteModal = () =>
    modals.openConfirmModal({
      title: "Confirmar Exclusão",
      centered: true,
      children: <Text size="sm">Tem certeza que quer remover este programa da grade?</Text>,
      labels: { confirm: "Remover", cancel: "Cancelar" },
      confirmProps: { color: "red" },
      onConfirm: () => {
        // @ts-ignore
        startTransition(() => deleteScheduleProgram(id, imageUrl));
      },
    });

  return (
    <ActionIcon
      variant="light"
      color="red"
      aria-label="Deletar"
      onClick={openDeleteModal}
      loading={isPending}
    >
      <IconTrash size={16} />
    </ActionIcon>
  );
}

// Componente da Tabela de Programas por Dia
function DayScheduleTab({ programs }: { programs: Program[] }) {
  const rows = programs.sort((a, b) => a.startTime.localeCompare(b.startTime))
    .map((program: any) => (
      <Table.Tr key={program.id}>
        <Table.Td>
          <Image src={program.imageUrl} w={40} h={40} radius="md" fallbackSrc="https://via.placeholder.com/40" />
        </Table.Td>
        <Table.Td>
          <Text fw={500}>{program.programName}</Text>
        </Table.Td>
        <Table.Td>{program.hostName}</Table.Td>
        <Table.Td>
          <Text>{program.startTime.substring(0, 5)} - {program.endTime.substring(0, 5)}</Text>
        </Table.Td>
        <Table.Td>
          <Group gap="xs" justify="flex-end">
            <ActionIcon
              component={Link}
              href={`/admin/schedule/${program.id}/edit`}
              variant="light"
            >
              <IconEdit size={16} />
            </ActionIcon>
            <DeleteProgramButton id={program.id} imageUrl={program.imageUrl} />
          </Group>
        </Table.Td>
      </Table.Tr>
    ));

  return (
    <Table verticalSpacing="sm" striped withTableBorder>
      <Table.Thead>
        <Table.Tr>
          <Table.Th w={60}></Table.Th>
          <Table.Th>Programa</Table.Th>
          <Table.Th>Host</Table.Th>
          <Table.Th>Horário</Table.Th>
          <Table.Th />
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {rows.length > 0 ? (
            rows
          ) : (
            <Table.Tr>
              <Table.Td colSpan={5}>
                <Text ta="center">Nenhum programa agendado para este dia.</Text>
              </Table.Td>
            </Table.Tr>
          )}
      </Table.Tbody>
    </Table>
  );
}

// Componente principal da Página
export function SchedulePageClient({ programs }: { programs: Program[] }) {
  
  // Agrupa os programas por dia da semana
  const programsByDay = programs.reduce((acc, program) => {
    // @ts-ignore
    const day = program.dayOfWeek;
    if (!acc[day]) {
      acc[day] = [];
    }
    acc[day].push(program);
    return acc;
  }, {} as Record<number, Program[]>);

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={1}>Gerenciar Programação</Title>
        <Button
          component={Link}
          href="/admin/schedule/new"
          leftSection={<IconPlus size={18} />}
        >
          Adicionar Programa
        </Button>
      </Group>

      <Tabs defaultValue="1">
        <Tabs.List grow>
          <Tabs.Tab value="1">Segunda</Tabs.Tab>
          <Tabs.Tab value="2">Terça</Tabs.Tab>
          <Tabs.Tab value="3">Quarta</Tabs.Tab>
          <Tabs.Tab value="4">Quinta</Tabs.Tab>
          <Tabs.Tab value="5">Sexta</Tabs.Tab>
          <Tabs.Tab value="6">Sábado</Tabs.Tab>
          <Tabs.Tab value="0">Domingo</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="1" pt="md"><DayScheduleTab programs={programsByDay[1] || []} /></Tabs.Panel>
        <Tabs.Panel value="2" pt="md"><DayScheduleTab programs={programsByDay[2] || []} /></Tabs.Panel>
        <Tabs.Panel value="3" pt="md"><DayScheduleTab programs={programsByDay[3] || []} /></Tabs.Panel>
        <Tabs.Panel value="4" pt="md"><DayScheduleTab programs={programsByDay[4] || []} /></Tabs.Panel>
        <Tabs.Panel value="5" pt="md"><DayScheduleTab programs={programsByDay[5] || []} /></Tabs.Panel>
        <Tabs.Panel value="6" pt="md"><DayScheduleTab programs={programsByDay[6] || []} /></Tabs.Panel>
        <Tabs.Panel value="0" pt="md"><DayScheduleTab programs={programsByDay[0] || []} /></Tabs.Panel>
      </Tabs>
    </Stack>
  );
}