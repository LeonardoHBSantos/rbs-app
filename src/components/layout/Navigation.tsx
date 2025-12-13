// components/Navigation.tsx
"use client";

import Link from "next/link";
import { UnstyledButton, Stack, Text, Group, Box } from "@mantine/core";
import { Home, Newspaper, Gift, Radio, Info } from "lucide-react";
import {
  forwardRef,
  useState,
  useRef,
  useLayoutEffect, // Usamos useLayoutEffect para medições de DOM
} from "react";
import { useResizeObserver } from "@mantine/hooks"; // Para recalcular em resize

// Nossos 5 itens. "Home" é o item central.
const navItems = [
  { id: "news", href: "/news", icon: Newspaper, label: "News" },
  { id: "raffles", href: "/raffles", icon: Gift, label: "Raffles" },
  { id: "home", href: "/", icon: Home, label: "Home" }, // Item Central (FAB)
  { id: "live", href: "/live", icon: Radio, label: "Live" },
  { id: "about", href: "/about", icon: Info, label: "About" },
];

interface NavigationProps {
  currentPage: string;
}

export function Navigation({ currentPage }: NavigationProps) {
  // 1. Armazena a ref de cada item de navegação
  const itemRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  // 2. Armazena a ref do container para observar o resize
  const [containerRef, rect] = useResizeObserver();
  // 3. Armazena o estilo (left, width) da "pílula" deslizante
  const [pillStyle, setPillStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // 4. Efeito para atualizar a posição da pílula
  useLayoutEffect(() => {
    const node = itemRefs.current.get(currentPage); // Pega o nó ativo

    if (node) {
      const { offsetLeft, offsetWidth } = node;
      // Define a nova posição e largura da pílula
      setPillStyle({
        left: offsetLeft,
        width: offsetWidth,
        opacity: 1,
      });
    }
    // Roda quando a página atual muda ou quando o container muda de tamanho
  }, [currentPage, rect.width]);

  return (
    <Box
      ref={containerRef} // Adiciona a ref do observer
      bg="primary"
      style={{ position: "relative", height: 80 }}
    >
      {/* 5. A PÍLULA DESLIZANTE */}
      {/* Este é o elemento que tem o fundo branco e anima */}
      <Box
        style={{
          position: "absolute",
          top: "8px", // Corresponde ao py={8} do NavItem original
          height: "calc(100% - 16px)",
          backgroundColor: "white",
          borderRadius: "var(--mantine-radius-xl)",
          // Aplicando o estilo do state
          left: pillStyle.left,
          width: pillStyle.width,
          opacity: pillStyle.opacity,
          // Animação suave
          transition: "all 0.3s ease-in-out",
          zIndex: 1,
        }}
      />

      <Group
        justify="space-around"
        gap={0}
        grow
        wrap="nowrap"
        style={{
          width: "100%",
          height: "100%",
          alignItems: "flex-start",
          paddingTop: "12px",
        }}
      >
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <NavItem
              key={item.id}
              item={item}
              isActive={isActive}
              // 6. Passa a ref para o NavItem
              ref={(node) => {
                if (node) itemRefs.current.set(item.id, node);
                else itemRefs.current.delete(item.id);
              }}
            />
          );
        })}
      </Group>
    </Box>
  );
}

// --- Subcomponente NavItem ---

interface NavItemProps {
  item: (typeof navItems)[0];
  isActive: boolean;
}

// 7. Precisamos usar `forwardRef` para que o pai (Navigation) possa obter a ref do UnstyledButton
const NavItem = forwardRef<HTMLButtonElement, NavItemProps>(
  ({ item, isActive }, ref) => {
    const Icon = item.icon;
    const itemColor = isActive
      ? "var(--mantine-color-primary-filled)"
      : "var(--mantine-color-white)";

    return (
      <UnstyledButton
        ref={ref} // 8. Anexa a ref
        component={Link}
        href={item.href}
        // 9. REMOVIDO: O fundo branco agora é controlado pela pílula deslizante
        // bg={isActive ? "white" : "transparent"}
        mx={8}
        py={8}
        style={{
          zIndex: 2, // Garante que o texto e ícone fiquem SOBRE a pílula
          flexBasis: "20%",
          borderRadius: "var(--mantine-radius-xl)",
        }}
      >
        <Stack align="center" gap={4}>
          <Icon
            size={18}
            color={itemColor}
            style={{ transition: "all 0.3s ease-in-out" }}
          />
          <Text
            size="xs"
            c={itemColor}
            fw={isActive ? 600 : 400}
            style={{ whiteSpace: "nowrap", transition: "all 0.3s ease-in-out" }}
          >
            {item.label}
          </Text>
        </Stack>
      </UnstyledButton>
    );
  }
);

NavItem.displayName = "NavItem"; // Necessário para o forwardRef
