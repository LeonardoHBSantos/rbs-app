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
import { useForm } from "@mantine/form";
import { Category, Article } from "@/types/app";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { upsertNewsArticle } from "@/app/(admin)/admin/news/actions";

interface NewsFormProps {
  article?: Article;
  categories: Category[];
}

export function NewsForm({ article, categories }: NewsFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    article?.imageUrl || null
  );

  const form = useForm({
    initialValues: {
      title: article?.title || "",
      excerpt: article?.excerpt || "",
      authorNameFallback: article?.authorNameFallback || "",
      categoryId: article?.category?.id?.toString() || "",
      content: article?.content || "",
    },
    validate: {
      title: (v) => (v.length < 5 ? "Título muito curto" : null),
      excerpt: (v) => (v.length < 10 ? "Resumo muito curto" : null),
      authorNameFallback: (v) => (v.length < 3 ? "Nome do autor curto" : null),
      categoryId: (v) => (v.length === 0 ? "Selecione uma categoria" : null),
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
      if (article?.id) {
        formData.append("id", article.id.toString());
      }
      formData.append("title", values.title);
      formData.append("excerpt", values.excerpt);
      formData.append("authorNameFallback", values.authorNameFallback);
      formData.append("categoryId", values.categoryId);
      formData.append("content", values.content);

      if (article?.imageUrl && !file) {
        formData.append("imageUrl", article.imageUrl);
      }
      if (file) {
        formData.append("image", file);
      }

      const result = await upsertNewsArticle(formData);

      if (result?.error) {
        // Lidar com erros de string ou Zod
        const errorMsg =
          typeof result.error === "string"
            ? result.error
            : Object.values(result.error).join(", ");
        setFormError(errorMsg);
      }
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Título da Notícia"
          placeholder="Aconteceu algo incrível..."
          required
          {...form.getInputProps("title")}
        />
        <Textarea
          label="Resumo (Excerpt)"
          placeholder="Um breve resumo que aparece nos cards..."
          required
          {...form.getInputProps("excerpt")}
        />
        <Select
          label="Categoria"
          placeholder="Selecione uma categoria"
          data={categories.map((c) => ({
            value: c.id.toString(),
            label: c.label,
          }))}
          required
          {...form.getInputProps("categoryId")}
        />
        <TextInput
          label="Nome do Autor"
          placeholder="Ex: João Silva"
          required
          {...form.getInputProps("authorNameFallback")}
        />
        <FileInput
          label="Imagem de Capa"
          placeholder="Clique para selecionar uma imagem"
          accept="image/png,image/jpeg,image/webp"
          value={file}
          onChange={handleFileChange}
        />
        {preview && (
          <Image src={preview} w={300} h="auto" radius="md" alt="Preview" />
        )}
        <Textarea
          label="Conteúdo Completo da Notícia"
          placeholder="Escreva o artigo completo aqui..."
          autosize
          minRows={10}
          {...form.getInputProps("content")}
        />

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
            {article ? "Salvar Notícia" : "Publicar Notícia"}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
