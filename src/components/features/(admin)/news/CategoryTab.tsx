"use client";

import {
  Stack,
  Table,
  Group,
  ActionIcon,
  Text,
  Badge,
  Button,
  Modal,
  TextInput,
  ColorInput,
  Paper,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { Category } from "@/types/app";
import { IconEdit, IconTrash, IconPlus } from "@tabler/icons-react";
import { useState, useTransition } from "react";
import { modals } from "@mantine/modals";
import {
  deleteCategory,
  upsertCategory,
} from "@/app/(admin)/admin/news/actions";
import { EmptyState, toast } from "@/components/ui";
import { Tag } from "lucide-react";

export function CategoryTab({ categories }: { categories: Category[] }) {
  const [opened, { open, close }] = useDisclosure(false);
  const [isPending, startTransition] = useTransition();
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);

  const form = useForm({
    initialValues: {
      label: "",
      color: "#0c2291",
    },
    validate: {
      label: (v) => (v.length < 2 ? "Nome muito curto" : null),
    },
  });

  const handleOpenModal = (category: Category | null) => {
    setCurrentCategory(category);
    if (category) {
      form.setValues(category);
    } else {
      form.reset();
    }
    open();
  };

  const handleSubmit = (values: typeof form.values) => {
    startTransition(async () => {
      const formData = new FormData();
      if (currentCategory?.id) {
        formData.append("id", currentCategory.id.toString());
      }
      formData.append("label", values.label);
      formData.append("color", values.color);

      const result = await upsertCategory(formData);
      if (result.success) {
        toast.success(
          currentCategory ? "Categoria atualizada!" : "Categoria criada!"
        );
        close();
      } else {
        toast.error("Erro ao salvar categoria");
      }
    });
  };

  const openDeleteModal = (id: number) =>
    modals.openConfirmModal({
      title: "Confirmar Exclusão",
      centered: true,
      children: (
        <Text size="sm">
          Tem certeza que quer deletar esta categoria? As notícias associadas
          ficarão sem categoria.
        </Text>
      ),
      labels: { confirm: "Deletar Categoria", cancel: "Cancelar" },
      confirmProps: { color: "red", radius: "sm" },
      cancelProps: { radius: "sm" },
      onConfirm: () => {
        startTransition(async () => {
          const result = await deleteCategory(id);
          if (result.success) {
            toast.success("Categoria deletada com sucesso!");
          } else {
            toast.error("Erro ao deletar categoria");
          }
        });
      },
    });

  return (
    <Stack gap="lg">
      <Modal
        opened={opened}
        onClose={close}
        title={currentCategory ? "Editar Categoria" : "Nova Categoria"}
        centered
        radius="md"
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Nome"
              placeholder="Ex: Regional"
              required
              radius="sm"
              {...form.getInputProps("label")}
            />
            <ColorInput
              label="Cor da Categoria"
              required
              radius="sm"
              {...form.getInputProps("color")}
            />
            <Group justify="flex-end" mt="md">
              <Button variant="default" onClick={close} radius="sm">
                Cancelar
              </Button>
              <Button type="submit" loading={isPending} radius="sm">
                Salvar
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      <Group justify="space-between" align="center">
        <Title order={2}>Categorias</Title>
        <Button
          leftSection={<IconPlus size={18} />}
          onClick={() => handleOpenModal(null)}
          radius="sm"
        >
          Nova Categoria
        </Button>
      </Group>

      {categories.length === 0 ? (
        <Paper p="xl" radius="md" withBorder>
          <EmptyState
            icon={Tag}
            title="Nenhuma categoria cadastrada"
            description="Crie categorias para organizar suas notícias."
          />
        </Paper>
      ) : (
        <Paper radius="md" withBorder style={{ overflow: "hidden" }}>
          <Table highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Nome</Table.Th>
                <Table.Th>Cor</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {categories.map((cat) => (
                <Table.Tr key={cat.id}>
                  <Table.Td>
                    <Text fw={500} size="sm">{cat.label}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge color={cat.color} radius="sm" variant="light" size="sm">
                      {cat.color}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs" justify="flex-end">
                      <ActionIcon
                        variant="light"
                        radius="sm"
                        size="lg"
                        onClick={() => handleOpenModal(cat)}
                      >
                        <IconEdit size={18} />
                      </ActionIcon>
                      <ActionIcon
                        variant="light"
                        color="red"
                        radius="sm"
                        size="lg"
                        onClick={() => openDeleteModal(cat.id)}
                      >
                        <IconTrash size={18} />
                      </ActionIcon>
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
