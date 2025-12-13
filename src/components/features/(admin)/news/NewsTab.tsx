"use client";

import {
  Stack,
  Table,
  Group,
  ActionIcon,
  Text,
  Badge,
  Button,
  Paper,
  Title,
} from "@mantine/core";
import { Article } from "@/types/app";
import { IconEdit, IconTrash, IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { useTransition } from "react";
import { modals } from "@mantine/modals";
import { deleteNewsArticle } from "@/app/(admin)/admin/news/actions";
import { EmptyState, toast } from "@/components/ui";
import { Newspaper } from "lucide-react";

interface NewsTabProps {
  news: Article[];
}

export function NewsTab({ news }: NewsTabProps) {
  const [isPending, startTransition] = useTransition();

  const openDeleteModal = (id: number, imageUrl: string | null) =>
    modals.openConfirmModal({
      title: "Confirmar Exclusão",
      centered: true,
      children: (
        <Text size="sm">Tem certeza que quer deletar esta notícia?</Text>
      ),
      labels: { confirm: "Deletar Notícia", cancel: "Cancelar" },
      confirmProps: { color: "red" },
      onConfirm: () => {
        startTransition(async () => {
          const result = await deleteNewsArticle(id, imageUrl);
          if (result.success) {
            toast.success("Notícia deletada com sucesso!");
          } else {
            toast.error("Erro ao deletar notícia");
          }
        });
      },
    });

  if (news.length === 0) {
    return (
      <Stack gap="lg">
        <Group justify="space-between" align="center">
          <Title order={2}>Notícias</Title>
          <Button
            component={Link}
            href="/admin/news/new"
            leftSection={<IconPlus size={18} />}
            radius="sm"
          >
            Nova Notícia
          </Button>
        </Group>
        <Paper p="xl" radius="md" withBorder shadow="sm">
          <EmptyState
            icon={Newspaper}
            title="Nenhuma notícia cadastrada"
            description="Comece criando sua primeira notícia clicando no botão acima."
          />
        </Paper>
      </Stack>
    );
  }

  const rows = news.map((article) => (
    <Table.Tr key={article.id}>
      <Table.Td>
        <Text fw={500} size="sm">{article.title}</Text>
      </Table.Td>
      <Table.Td>
        {article.category ? (
          <Badge color={article.category.color} radius="sm" variant="light">
            {article.category.label}
          </Badge>
        ) : (
          <Badge color="gray" radius="sm" variant="light">N/D</Badge>
        )}
      </Table.Td>
      <Table.Td>
        <Text size="sm">{article.authorNameFallback}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">
          {new Date(article.createdAt).toLocaleDateString("pt-BR")}
        </Text>
      </Table.Td>
      <Table.Td>
        <Group gap="xs" justify="flex-end">
          <ActionIcon
            component={Link}
            href={`/admin/news/${article.id}/edit`}
            variant="light"
            radius="sm"
            size="lg"
          >
            <IconEdit size={18} />
          </ActionIcon>
          <ActionIcon
            variant="light"
            color="red"
            radius="sm"
            size="lg"
            loading={isPending}
            onClick={() => openDeleteModal(article.id, article.imageUrl)}
          >
            <IconTrash size={18} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Stack gap="lg">
      <Group justify="space-between" align="center">
        <Title order={2}>Notícias</Title>
        <Button
          component={Link}
          href="/admin/news/new"
          leftSection={<IconPlus size={18} />}
          radius="sm"
        >
          Nova Notícia
        </Button>
      </Group>

      <Paper radius="md" withBorder style={{ overflow: "hidden" }}>
        <Table highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Título</Table.Th>
              <Table.Th>Categoria</Table.Th>
              <Table.Th>Autor</Table.Th>
              <Table.Th>Data</Table.Th>
              <Table.Th />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Paper>
    </Stack>
  );
}
