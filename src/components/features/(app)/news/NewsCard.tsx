"use client";

import { News } from "@/types/app";
import {
  Card,
  Image,
  Group,
  Badge,
  Box,
  Stack,
  Title,
  Text,
} from "@mantine/core";
import { Clock, User } from "lucide-react";
import Link from "next/link";

interface NewsCardProps {
  news: News;
}

// Função para formatar o tempo (simplificada)
function formatTimeAgo(dateString: string) {
  // Em um app real, use 'date-fns'
  // Por enquanto, apenas exibimos a data
  return new Date(dateString).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
  });
}

export function NewsCard({ news }: NewsCardProps) {
  return (
    <Link href={`/news/${news.id}`} style={{ textDecoration: "none" }}>
      <Card
        p={0}
        radius="lg"
        withBorder
        shadow="sm"
        style={{ overflow: "hidden" }}
      >
        <Card.Section pos="relative">
          <Image
            src={news.imageUrl}
            fallbackSrc="https://via.placeholder.com/400x250"
            alt={news.title}
            h={160}
            fit="cover"
          />
          <Badge
            variant="filled"
            color={news.category.color}
            radius="xl"
            pos="absolute"
            top={32}
            left={32}
            style={{ zIndex: 1 }}
          >
            {news.category.label}
          </Badge>
        </Card.Section>

        <Stack p="md" gap="sm">
          <Title order={3} size="h4" lineClamp={2}>
            {news.title}
          </Title>
          <Text size="sm" c="dimmed" lineClamp={2}>
            {news.excerpt}
          </Text>
          <Group gap="md">
            <Group gap={4} align="center">
              <User size={14} color="var(--mantine-color-dimmed)" />
              <Text size="xs" c="dimmed">
                {news.authorNameFallback}
              </Text>
            </Group>
            <Group gap={4} align="center">
              <Clock size={14} color="var(--mantine-color-dimmed)" />
              <Text size="xs" c="dimmed">
                {formatTimeAgo(news.createdAt)}
              </Text>
            </Group>
          </Group>
        </Stack>
      </Card>
    </Link>
  );
}
