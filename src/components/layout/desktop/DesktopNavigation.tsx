"use client";

import { Box, Container, Group, UnstyledButton, Text } from "@mantine/core";
import { Home, Newspaper, Radio, Gift, Info } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
    { href: "/", label: "Início", icon: Home },
    { href: "/news", label: "Notícias", icon: Newspaper },
    { href: "/live", label: "Ao Vivo", icon: Radio },
    { href: "/raffles", label: "Sorteios", icon: Gift },
    { href: "/about", label: "Sobre", icon: Info },
];

export function DesktopNavigation() {
    const pathname = usePathname();
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    return (
        <Box
            style={{
                backgroundColor: "rgba(12, 34, 145, 0.5)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(8px)",
            }}
        >
            <Container size="xl">
                <Group gap={0} h={48}>
                    {navItems.map((item) => {
                        const isActive =
                            pathname === item.href ||
                            (item.href !== "/" && pathname.startsWith(item.href));
                        const isHovered = hoveredItem === item.href;
                        const Icon = item.icon;

                        return (
                            <UnstyledButton
                                key={item.href}
                                component={Link}
                                href={item.href}
                                px="xl"
                                h="100%"
                                onMouseEnter={() => setHoveredItem(item.href)}
                                onMouseLeave={() => setHoveredItem(null)}
                                style={{
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    color: isActive
                                        ? "white"
                                        : isHovered
                                            ? "rgba(255, 255, 255, 0.9)"
                                            : "rgba(255, 255, 255, 0.7)",
                                    fontWeight: isActive ? 600 : 400,
                                    fontSize: 14,
                                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                    backgroundColor: isHovered
                                        ? "rgba(255, 255, 255, 0.05)"
                                        : "transparent",
                                    borderBottom: isActive
                                        ? "3px solid white"
                                        : "3px solid transparent",
                                }}
                            >
                                <Icon
                                    size={18}
                                    style={{
                                        transition: "transform 0.2s",
                                        transform: isHovered ? "scale(1.1)" : "scale(1)",
                                    }}
                                />
                                <Text size="sm" fw={isActive ? 600 : 400}>
                                    {item.label}
                                </Text>

                                {/* Indicador de hover */}
                                {isHovered && !isActive && (
                                    <Box
                                        style={{
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: 3,
                                            backgroundColor: "rgba(255, 255, 255, 0.3)",
                                            transition: "all 0.2s",
                                        }}
                                    />
                                )}
                            </UnstyledButton>
                        );
                    })}
                </Group>
            </Container>
        </Box>
    );
}
