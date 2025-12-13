"use client";

import { Title, Stack, Tabs } from "@mantine/core";
import { Category, Article } from "@/types/app";
import { NewsTab } from "@/components/features/(admin)/news/NewsTab";
import { CategoryTab } from "@/components/features/(admin)/news/CategoryTab";

// Tipos das props que vêm do Server Component
interface NewsPageClientProps {
  news: Article[];
  categories: Category[];
}

export function NewsPageClient({ news, categories }: NewsPageClientProps) {
  return (
    <Stack>
      <Title order={1}>Gerenciar Notícias e Categorias</Title>

      <Tabs defaultValue="news">
        <Tabs.List>
          <Tabs.Tab value="news">Notícias</Tabs.Tab>
          <Tabs.Tab value="categories">Categorias</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="news" pt="md">
          <NewsTab news={news} />
        </Tabs.Panel>

        <Tabs.Panel value="categories" pt="md">
          <CategoryTab categories={categories} />
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
