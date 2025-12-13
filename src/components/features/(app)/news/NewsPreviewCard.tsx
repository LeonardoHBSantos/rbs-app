// src/components/features/home/NewsPreviewCard.tsx
"use client";

import { Paper, Group, Text, Stack } from "@mantine/core";
import Link from "next/link";
import Image from "next/image";

type NewsItem = {
  id: number;
  title: string | null;
  imageUrl: string | null;
  createdAt: string; // Vem como string ISO
};

interface NewsPreviewCardProps {
  news: NewsItem;
}

// Função para formatar o tempo (simplificada)
function formatTimeAgo(dateString: string) {
  // Em um app real, use 'date-fns'
  return new Date(dateString).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
  });
}

export function NewsPreviewCard({ news }: NewsPreviewCardProps) {
  return (
    <Paper
      component={Link}
      href={`/news/${news.id}`} // Link para a notícia específica
      p="md"
      radius="lg"
      withBorder
      style={{ textDecoration: "none" }}
    >
      <Group wrap="nowrap">
        <Image
          src={news.imageUrl || "https://via.placeholder.com/64"}
          alt={news.title || "Notícia"}
          width={64}
          height={64}
          style={{ borderRadius: "var(--mantine-radius-md)", objectFit: "cover" }}
        />
        <Stack gap={0} style={{ flex: 1, minWidth: 0 }}>
          <Text fw={500} size="sm" lineClamp={2}>
            {news.title}
          </Text>
          <Text size="xs" c="dimmed">
            {formatTimeAgo(news.createdAt)}
          </Text>
        </Stack>
      </Group>
    </Paper>
  );
}
