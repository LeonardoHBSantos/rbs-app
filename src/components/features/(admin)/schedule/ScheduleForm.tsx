"use client";

import {
  TextInput,
  Button,
  Stack,
  Select,
  Image,
  FileInput,
  Group,
  Alert,
} from "@mantine/core";
// 1. Importar o TimeInput
import { TimeInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { Program } from "@/types/app";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { IconClock } from "@tabler/icons-react";
import { upsertScheduleProgram } from "@/app/(admin)/admin/schedule/actions";

interface ScheduleFormProps {
  program?: Program | null;
}

const weekDays = [
  { value: "0", label: "Domingo" },
  { value: "1", label: "Segunda-feira" },
  { value: "2", label: "Terça-feira" },
  { value: "3", label: "Quarta-feira" },
  { value: "4", label: "Quinta-feira" },
  { value: "5", label: "Sexta-feira" },
  { value: "6", label: "Sábado" },
];

export function ScheduleForm({ program }: ScheduleFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    program?.imageUrl || null
  );

  const form = useForm({
    initialValues: {
      programName: program?.programName || "",
      hostName: program?.hostName || "",
      // @ts-ignore (program.dayOfWeek é number, mas o form usa string)
      dayOfWeek: program?.dayOfWeek?.toString() || "1",
      startTime: program?.startTime ? program.startTime.substring(0, 5) : "", // Formato HH:MM
      endTime: program?.endTime ? program.endTime.substring(0, 5) : "", // Formato HH:MM
    },
    validate: {
      programName: (val) => (val.length < 3 ? "Nome é obrigatório" : null),
      startTime: (val) =>
        !val.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
          ? "Formato HH:MM"
          : null,
      endTime: (val) =>
        !val.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
          ? "Formato HH:MM"
          : null,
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
    startTransition(async () => {
      const formData = new FormData();
      if (program?.id) {
        // @ts-ignore (o tipo AppProgram não tem id, mas o program vindo do DB tem)
        formData.append("id", program.id.toString());
      }
      formData.append("programName", values.programName);
      formData.append("hostName", values.hostName || "");
      formData.append("dayOfWeek", values.dayOfWeek);
      formData.append("startTime", values.startTime);
      formData.append("endTime", values.endTime);

      if (program?.imageUrl && !file) {
        formData.append("imageUrl", program.imageUrl);
      }
      if (file) {
        formData.append("image", file);
      }

      const result = await upsertScheduleProgram(formData);

      if (result?.error) {
        const errorMsg =
          typeof result.error === "string"
            ? result.error
            : Object.values(result.error).join(", ");
        setFormError(errorMsg);
      }
    });
  };

  return (
    <Stack component="form" onSubmit={form.onSubmit(handleSubmit)}>
      <TextInput
        label="Nome do Programa"
        placeholder="Ex: Manhã Show"
        required
        {...form.getInputProps("programName")}
      />
      <TextInput
        label="Apresentador(es) (Host)"
        placeholder="Ex: João Silva"
        {...form.getInputProps("hostName")}
      />
      <Select
        label="Dia da Semana"
        data={weekDays}
        required
        {...form.getInputProps("dayOfWeek")}
      />
      <Group grow>
        <TimeInput
          label="Horário de Início"
          leftSection={<IconClock size={16} />}
          required
          {...form.getInputProps("startTime")}
        />
        <TimeInput
          label="Horário de Término"
          leftSection={<IconClock size={16} />}
          required
          {...form.getInputProps("endTime")}
        />
      </Group>
      <FileInput
        label="Imagem do Programa"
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
          {program ? "Salvar Alterações" : "Adicionar Programa"}
        </Button>
      </Group>
    </Stack>
  );
}
