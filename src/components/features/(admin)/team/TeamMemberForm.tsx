"use client";

import {
  TextInput,
  Textarea,
  Button,
  Stack,
  Image,
  FileInput,
  Group,
  Alert,
  NumberInput,
  TagsInput,
  Avatar,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { TeamMember } from "@/types/app";
import { upsertTeamMember } from "@/app/(admin)/admin/team/actions";

interface TeamMemberFormProps {
  member?: TeamMember | null;
}

export function TeamMemberForm({ member }: TeamMemberFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    member?.imageUrl || null
  );

  const [audioFile, setAudioFile] = useState<File | null>(null);

  const form = useForm({
    initialValues: {
      name: member?.name || "",
      role: member?.role || "",
      birthDate: member?.birthDate || "",
      favoriteMusic: member?.favoriteMusic || "",
      biography: member?.biography || "",
      programs: member?.programs || [],
      scheduleInfo: member?.scheduleInfo || "",
      socialInstagram: member?.socialInstagram || "",
      quote: member?.quote || "",
      displayOrder: member?.displayOrder || 0,
    },
    validate: {
      name: (val) => (val.length < 3 ? "Nome é obrigatório" : null),
      role: (val) => (val.length < 3 ? "Função é obrigatória" : null),
    },
  });

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (values: typeof form.values) => {
    setFormError(null);
    startTransition(async () => {
      const formData = new FormData();
      if (member?.id) formData.append("id", member.id.toString());

      // Passa todos os dados de texto
      formData.append("name", values.name);
      formData.append("role", values.role);
      formData.append("birthDate", values.birthDate || "");
      formData.append("favoriteMusic", values.favoriteMusic || "");
      formData.append("biography", values.biography || "");
      formData.append("programs", values.programs.join(",")); // Converte array para string
      formData.append("scheduleInfo", values.scheduleInfo || "");
      formData.append("socialInstagram", values.socialInstagram || "");
      formData.append("quote", values.quote || "");
      formData.append("displayOrder", values.displayOrder.toString());

      // Passa URLs existentes (para caso não mudem)
      if (member?.imageUrl && !imageFile)
        formData.append("imageUrl", member.imageUrl);
      if (member?.audioClipUrl && !audioFile)
        formData.append("audioClipUrl", member.audioClipUrl);

      // Passa novos arquivos
      if (imageFile) formData.append("image", imageFile);
      if (audioFile) formData.append("audio", audioFile);

      const result = await upsertTeamMember(formData);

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
    <Stack component="form" onSubmit={form.onSubmit(handleSubmit)} pb="xl">
      <Group align="flex-end" gap="md">
        <Avatar src={imagePreview} size="xl" radius="md" />
        <FileInput
          label="Avatar (Foto)"
          placeholder="Selecionar imagem..."
          accept="image/png,image/jpeg,image/webp"
          value={imageFile}
          onChange={handleImageChange}
          style={{ flex: 1 }}
        />
      </Group>

      <TextInput
        label="Nome Completo"
        placeholder="Nome do Locutor"
        required
        {...form.getInputProps("name")}
      />
      <TextInput
        label="Função (Cargo)"
        placeholder="Ex: Locutor, Diretor"
        required
        {...form.getInputProps("role")}
      />
      <TextInput
        label="Data de Nasc."
        placeholder="Ex: 10 de Janeiro"
        {...form.getInputProps("birthDate")}
      />
      <TextInput
        label="Música Favorita"
        placeholder="Ex: Artista - Música"
        {...form.getInputProps("favoriteMusic")}
      />
      <Textarea
        label="Biografia"
        placeholder="Conte a história..."
        autosize
        minRows={4}
        {...form.getInputProps("biography")}
      />

      <TagsInput
        label="Programas"
        placeholder="Aperte 'Enter' para adicionar (Ex: Manhã Show)"
        {...form.getInputProps("programs")}
      />

      <TextInput
        label="Horários de Atuação"
        placeholder="Ex: Seg a Sex, 08h-12h"
        {...form.getInputProps("scheduleInfo")}
      />
      <TextInput
        label="Instagram"
        placeholder="https://instagram.com/..."
        {...form.getInputProps("socialInstagram")}
      />
      <Textarea
        label="Frase (Citação)"
        placeholder="Uma frase marcante..."
        {...form.getInputProps("quote")}
      />

      <FileInput
        label="Áudio de Apresentação (Clipe)"
        placeholder="Selecionar arquivo MP3..."
        accept="audio/mp3,audio/mpeg"
        value={audioFile}
        onChange={setAudioFile}
      />
      {member?.audioClipUrl && !audioFile && (
        <audio controls src={member.audioClipUrl} style={{ width: "100%" }}>
          Seu navegador não suporta áudio.
        </audio>
      )}

      <NumberInput
        label="Ordem de Exibição"
        placeholder="0"
        min={0}
        {...form.getInputProps("displayOrder")}
      />

      {formError && (
        <Alert title="Erro" color="red" icon={<AlertCircle />}>
          {" "}
          {formError}{" "}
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
          {member ? "Salvar Alterações" : "Adicionar Membro"}
        </Button>
      </Group>
    </Stack>
  );
}
