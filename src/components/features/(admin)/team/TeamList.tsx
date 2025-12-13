"use client";

import {
  Title,
  Stack,
  Button,
  Table,
  Group,
  ActionIcon,
  Text,
  Avatar,
  Paper,
} from "@mantine/core";
import { IconEdit, IconTrash, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { useTransition } from "react";
import { modals } from "@mantine/modals";
import { TeamMember } from "@/types/app";
import { deleteTeamMember } from "@/app/(admin)/admin/team/actions";
import { EmptyState, toast } from "@/components/ui";
import { Users } from "lucide-react";

function DeleteMemberButton({ member }: { member: TeamMember }) {
  const [isPending, startTransition] = useTransition();
  const openDeleteModal = () =>
    modals.openConfirmModal({
      title: "Confirmar Exclusão",
      centered: true,
      children: (
        <Text size="sm">Tem certeza que quer deletar {member.name}?</Text>
      ),
      labels: { confirm: "Deletar", cancel: "Cancelar" },
      confirmProps: { color: "red", radius: "sm" },
      cancelProps: { radius: "sm" },
      onConfirm: () => {
        startTransition(async () => {
          const result = await deleteTeamMember(
            member.id,
            member.imageUrl,
            member.audioClipUrl
          );
          if (result.success) {
            toast.success("Membro deletado com sucesso!");
          } else {
            toast.error("Erro ao deletar membro");
          }
        });
      },
    });

  return (
    <ActionIcon
      variant="light"
      color="red"
      radius="sm"
      size="lg"
      onClick={openDeleteModal}
      loading={isPending}
    >
      <IconTrash size={18} />
    </ActionIcon>
  );
}

export function TeamListClient({ members }: { members: TeamMember[] }) {
  return (
    <Stack gap="lg">
      <Group justify="space-between" align="center">
        <Title order={2}>Gerenciar Equipe</Title>
        <Button
          component={Link}
          href="/admin/team/new"
          leftSection={<IconPlus size={18} />}
          radius="sm"
        >
          Novo Membro
        </Button>
      </Group>

      {members.length === 0 ? (
        <Paper p="xl" radius="md" withBorder>
          <EmptyState
            icon={Users}
            title="Nenhum membro cadastrado"
            description="Adicione membros da equipe e locutores da rádio."
          />
        </Paper>
      ) : (
        <Paper radius="md" withBorder style={{ overflow: "hidden" }}>
          <Table highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Foto</Table.Th>
                <Table.Th>Nome</Table.Th>
                <Table.Th>Função</Table.Th>
                <Table.Th>Slug (Link)</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {members.map((member) => (
                <Table.Tr key={member.id}>
                  <Table.Td>
                    <Avatar src={member.imageUrl} radius="sm" size="md" />
                  </Table.Td>
                  <Table.Td>
                    <Text fw={500} size="sm">{member.name}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{member.role}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" c="dimmed">{member.slug}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs" justify="flex-end">
                      <ActionIcon
                        component={Link}
                        href={`/admin/team/${member.id}/edit`}
                        variant="light"
                        radius="sm"
                        size="lg"
                      >
                        <IconEdit size={18} />
                      </ActionIcon>
                      <DeleteMemberButton member={member} />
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
