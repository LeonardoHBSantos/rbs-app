"use client";

import {
    Stack,
    Paper,
    Title,
    Text,
    Button,
    Divider,
    Group,
    Badge,
    Avatar,
} from "@mantine/core";
import {
    Calendar,
    TrendingUp,
    Users,
    Clock,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";

export function DesktopSidebar() {
    return (
        <Stack gap="lg">
            {/* Próximos Programas */}
            <Paper p="md" radius="lg" withBorder>
                <Group justify="space-between" mb="md">
                    <Group gap="xs">
                        <Calendar size={18} className="text-blue-500" />
                        <Title order={4} size="h5">
                            A Seguir
                        </Title>
                    </Group>
                    <Button
                        component={Link}
                        href="/schedule"
                        variant="subtle"
                        size="xs"
                        rightSection={<ArrowRight size={14} />}
                    >
                        Ver tudo
                    </Button>
                </Group>

                <Stack gap="md">
                    {[1, 2, 3].map((i) => (
                        <Group key={i} wrap="nowrap" align="flex-start">
                            <Text size="sm" fw={500} w={45} c="dimmed">
                                14:00
                            </Text>
                            <Stack gap={2}>
                                <Text size="sm" fw={600} lineClamp={1}>
                                    Tarde Legal
                                </Text>
                                <Text size="xs" c="dimmed">
                                    Com João Silva
                                </Text>
                            </Stack>
                        </Group>
                    ))}
                </Stack>
            </Paper>

            {/* Top Ouvintes / Comunidade */}
            <Paper p="md" radius="lg" withBorder>
                <Group gap="xs" mb="md">
                    <Users size={18} className="text-green-500" />
                    <Title order={4} size="h5">
                        Comunidade
                    </Title>
                </Group>

                <Stack gap="sm">
                    <Group justify="space-between">
                        <Text size="sm" c="dimmed">
                            Ouvintes Online
                        </Text>
                        <Badge color="green" variant="light">
                            1,247
                        </Badge>
                    </Group>
                    <Divider />
                    <Text size="xs" c="dimmed" ta="center">
                        Junte-se ao nosso grupo no WhatsApp e participe da programação!
                    </Text>
                    <Button variant="light" color="green" fullWidth size="xs">
                        Entrar no Grupo
                    </Button>
                </Stack>
            </Paper>

            {/* Notícias em Destaque */}
            <Paper p="md" radius="lg" withBorder>
                <Group gap="xs" mb="md">
                    <TrendingUp size={18} className="text-red-500" />
                    <Title order={4} size="h5">
                        Destaques
                    </Title>
                </Group>

                <Stack gap="md">
                    {[1, 2].map((i) => (
                        <Link
                            key={i}
                            href={`/news/${i}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <Group wrap="nowrap" align="flex-start">
                                <div className="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0" />
                                <Text size="sm" lineClamp={2} className="hover:text-blue-400 transition-colors">
                                    Prefeitura anuncia novas obras no centro da cidade para 2025
                                </Text>
                            </Group>
                        </Link>
                    ))}
                </Stack>
            </Paper>
        </Stack>
    );
}
