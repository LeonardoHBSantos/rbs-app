"use client";

import {
  TextInput,
  Textarea,
  Button,
  Stack,
  Select,
  Image,
  FileInput,
  Group,
  Alert,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { Raffle } from "@/types/app";
import { useState, useTransition } from "react";
import { upsertRaffle } from "../../../../app/(admin)/admin/raffles/actions";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { IMaskInput } from "react-imask";

interface RaffleFormProps {
  raffle?: Raffle | null;
}

export function RaffleForm({ raffle }: RaffleFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);

  // Estado para o upload de imagem
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    raffle?.imageUrl || null
  );

  const form = useForm({
    initialValues: {
      title: raffle?.title || "",
      description: raffle?.description || "",
      status: raffle?.status || "active",
      endDate: raffle?.endDate ? new Date(raffle.endDate) : null,
      winnerNameFallback: raffle?.winnerNameFallback || "",
    },
    validate: {
      title: (val) => (val.length < 3 ? "Título é obrigatório" : null),
    },
  });

  const handleFileChange = (payload: File | null) => {
    setFile(payload);
    if (payload) {
      setPreview(URL.createObjectURL(payload));
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (values: typeof form.values) => {
    setFormError(null);

    console.log(values);
    startTransition(async () => {
      const formData = new FormData();

      // Adiciona o ID se estiver editando
      if (raffle?.id) {
        formData.append("id", raffle.id.toString());
      }

      // Adiciona dados de texto
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("status", values.status);
      formData.append("winnerNameFallback", values.winnerNameFallback);

      // Adiciona data (se existir)
      if (values.endDate) {
        formData.append("endDate", new Date(values.endDate).toISOString());
      }

      // Adiciona a URL da imagem existente (para o caso de não ser alterada)
      if (raffle?.imageUrl && !file) {
        formData.append("imageUrl", raffle.imageUrl);
      }

      // Adiciona o NOVO arquivo de imagem (se houver)
      if (file) {
        formData.append("image", file);
      }

      // Chama a Server Action
      const result = await upsertRaffle(formData);

      if (result?.error) {
        if (typeof result.error === "string") {
          setFormError(result.error);
        } else {
          // Lidar com erros de Zod (opcional, mas bom)
          setFormError("Verifique os campos do formulário.");
        }
      }
    });
  };

  return (
    <Stack component="form" onSubmit={form.onSubmit(handleSubmit)}>
      <TextInput
        label="Título"
        placeholder="Sorteio de..."
        required
        {...form.getInputProps("title")}
      />
      <Textarea
        label="Descrição"
        placeholder="Detalhes do sorteio"
        {...form.getInputProps("description")}
      />
      <Select
        label="Status"
        data={[
          { value: "active", label: "Ativo" },
          { value: "finished", label: "Encerrado" },
        ]}
        required
        {...form.getInputProps("status")}
      />
      <DatePickerInput
        label="Data de Término"
        placeholder="Selecione a data"
        {...form.getInputProps("endDate")}
      />
      <TextInput
        label="Nome do Ganhador (se encerrado)"
        placeholder="Nome do ganhador"
        {...form.getInputProps("winnerNameFallback")}
      />

      <FileInput
        label="Imagem do Sorteio"
        placeholder="Clique para selecionar uma imagem"
        accept="image/png,image/jpeg,image/webp"
        value={file}
        onChange={handleFileChange}
      />
      {preview && (
        <Image src={preview} w={200} h="auto" radius="md" alt="Preview" />
      )}

      {formError && (
        <Alert title="Erro" color="red" icon={<AlertCircle />}>
          {formError}
        </Alert>
      )}

      <Group justify="flex-end" mt="md">
        <Button
          variant="default"
          onClick={() => router.back()}
          disabled={isPending}
        >
          Cancelar
        </Button>
        <Button type="submit" loading={isPending}>
          {raffle ? "Salvar Alterações" : "Criar Sorteio"}
        </Button>
      </Group>
    </Stack>
  );
}
