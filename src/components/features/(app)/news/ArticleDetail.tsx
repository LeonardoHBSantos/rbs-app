// src/components/features/news/ArticleDetail.tsx
"use client";

import { Article } from "@/types/app";
import { Stack, Title, Text, Group, Badge, Paper } from "@mantine/core";
import Image from "next/image";
import { Clock, User } from "lucide-react";
import { notFound } from "next/navigation";

// Função para formatar o tempo (simplificada)
function formatTime(dateString: string) {
  return new Date(dateString).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function ArticleDetail({ article }: { article: Article | null }) {
  // Se o fetch do servidor não retornar nada, renderiza 404
  if (!article) {
    notFound();
  }

  return (
    <Stack gap="md" p="md">
      <Badge
        variant="filled"
        color={article.category.color}
        radius="xl"
        size="lg"
      >
        {article.category.label}
      </Badge>

      <Title order={1}>{article.title}</Title>

      <Group gap="md">
        <Group gap={4} align="center">
          <User size={14} color="var(--mantine-color-dimmed)" />
          <Text size="xs" c="dimmed">
            {article.authorNameFallback}
          </Text>
        </Group>
        <Group gap={4} align="center">
          <Clock size={14} color="var(--mantine-color-dimmed)" />
          <Text size="xs" c="dimmed">
            {formatTime(article.createdAt)}
          </Text>
        </Group>
      </Group>

      <div style={{ position: "relative", width: "100%", height: 250 }}>
        <Image
          src={article.imageUrl || "https://via.placeholder.com/600x300"}
          alt={article.title}
          fill
          style={{ objectFit: "cover", borderRadius: "var(--mantine-radius-md)" }}
          priority
        />
      </div>

      {/* 3. Conteúdo do Artigo */}
      {/* NOTA: Por segurança, estamos renderizando como texto simples.
        Para renderizar HTML ou Markdown, precisaríamos de:
        <div dangerouslySetInnerHTML={{ __html: article.content || "" }} />
        (Isso exigiria sanitização de HTML no backend!)
      */}
      <Paper p="md" bg="gray.0" radius="md">
        <Text style={{ whiteSpace: "pre-wrap" }} c="dark.5">
          {article.content || article.excerpt}
        </Text>
      </Paper>
    </Stack>
  );
}
