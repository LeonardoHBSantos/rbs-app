"use client"; // Este componente usa hooks do Mantine

import { Badge, Box } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import { Category } from "@/types/app";

interface CategoryCarouselClientProps {
  categories: Category[];
}

export function CategoryCarouselClient({
  categories,
}: CategoryCarouselClientProps) {
  return (
    <Box py="xs">
      <Carousel
        slideSize="auto"
        slideGap="sm"
        withControls={false}
        emblaOptions={{
          dragFree: true,
          align: "start",
          loop: true,
        }}
      >
        {categories.map((category) => (
          <Carousel.Slide key={category.id} style={{ width: "auto" }}>
            <Badge
              component="a"
              href={`#category-${category.id}`}
              variant="filled"
              color={category.color}
              size="lg"
              radius="xl"
              style={{
                cursor: "pointer",
                boxShadow: "var(--mantine-shadow-sm)",
              }}
            >
              {category.label}
            </Badge>
          </Carousel.Slide>
        ))}
      </Carousel>
    </Box>
  );
}
