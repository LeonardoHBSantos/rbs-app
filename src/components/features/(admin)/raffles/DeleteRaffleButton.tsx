"use client";

import { deleteRaffle } from "@/app/(admin)/admin/raffles/actions";
import { ActionIcon, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconTrash } from "@tabler/icons-react";
import { useTransition } from "react";
import { toast } from "@/components/ui";

interface DeleteRaffleButtonProps {
  id: number;
  imageUrl: string | null;
}

export function DeleteRaffleButton({ id, imageUrl }: DeleteRaffleButtonProps) {
  const [isPending, startTransition] = useTransition();

  const openDeleteModal = () =>
    modals.openConfirmModal({
      title: "Confirmar Exclusão",
      centered: true,
      children: (
        <Text size="sm">
          Tem certeza que quer deletar este sorteio? Esta ação é permanente.
        </Text>
      ),
      labels: { confirm: "Deletar Sorteio", cancel: "Cancelar" },
      confirmProps: { color: "red", radius: "sm" },
      cancelProps: { radius: "sm" },
      onConfirm: () => {
        startTransition(async () => {
          const result = await deleteRaffle(id, imageUrl);
          if (result.success) {
            toast.success("Sorteio deletado com sucesso!");
          } else {
            toast.error("Erro ao deletar sorteio");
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
      aria-label="Deletar"
      onClick={openDeleteModal}
      loading={isPending}
    >
      <IconTrash size={18} />
    </ActionIcon>
  );
}
