// src/components/features/home/AdCarousel.Client.tsx
"use client";

import { Carousel } from "@mantine/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import { useRef } from "react";

// 1. Defina o tipo de dados (traduzido do snake_case do DB)
type AdItem = {
  id: number;
  imageUrls: { [key: string]: string }; // JSONB
  linkUrl: string | null;
  title: string | null;
};

interface AdCarouselProps {
  items: AdItem[];
}

// 2. Este é o Componente de Cliente
export function AdCarouselClient({ items }: AdCarouselProps) {
  const autoplayRef = useRef(Autoplay({ delay: 5000 }));

  if (!items || items.length === 0) {
    return null; // Não renderiza nada se não houver anúncios
  }

  return (
    <Carousel
      height="auto"
      withControls={false}
      withIndicators
      emblaOptions={{
        loop: true,
        dragFree: false,
        align: "center",
      }}
      plugins={[autoplayRef.current]}
      onMouseEnter={autoplayRef.current.stop}
      onMouseLeave={() => autoplayRef.current.play()}
      styles={{ viewport: { borderRadius: "var(--mantine-radius-md)" } }}
    >
      {items.map((item) => (
        <Carousel.Slide key={item.id} component={item.linkUrl ? Link : "div"}>
          <Link
            href={item.linkUrl || ""}
            target={item.linkUrl ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            <div style={{ position: "relative", height: 150, width: "100%" }}>
              <Image
                src={item.imageUrls.banner_home} // Acessa a chave do JSONB
                alt={item.title || "Advertisement"}
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
          </Link>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}
