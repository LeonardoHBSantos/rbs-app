"use client";

import {
    Box,
    Container,
    Group,
    TextInput,
    ActionIcon,
    Tooltip,
    Avatar,
    Menu,
    Text,
    Indicator,
    Button,
} from "@mantine/core";
import {
    Search,
    Bell,
    User,
    Settings,
    LogOut,
    ChevronDown,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/core/Logo";
import { UserProfile } from "@/types/app";

interface DesktopHeaderProps {
    userProfile: UserProfile | null;
}

export function DesktopHeader({ userProfile }: DesktopHeaderProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [hasNotifications, setHasNotifications] = useState(true);

    return (
        <Box
            component="header"
            style={{
                position: "sticky",
                top: 0,
                zIndex: 100,
                height: 60,
                background: "linear-gradient(135deg, #0c2291 0%, #041a75 100%)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            }}
        >
            <Container size="xl" h="100%">
                <Group justify="space-between" h="100%" wrap="nowrap" gap="xl">
                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: "none" }}>
                        <Logo />
                    </Link>

                    {/* Barra de Busca */}
                    <TextInput
                        placeholder="Buscar notícias, lives, sorteios..."
                        leftSection={<Search size={16} />}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ flex: 1, maxWidth: 500 }}
                        styles={{
                            input: {
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                                color: "white",
                                "&::placeholder": {
                                    color: "rgba(255, 255, 255, 0.6)",
                                },
                                "&:focus": {
                                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                                    borderColor: "rgba(255, 255, 255, 0.4)",
                                },
                            },
                        }}
                        radius="xl"
                        size="md"
                    />

                    {/* Actions */}
                    <Group gap="md" wrap="nowrap">
                        {userProfile && (
                            <Tooltip label="Notificações" position="bottom">
                                <Indicator
                                    inline
                                    size={8}
                                    offset={4}
                                    position="top-end"
                                    color="red"
                                    disabled={!hasNotifications}
                                >
                                    <ActionIcon
                                        variant="subtle"
                                        color="white"
                                        size="lg"
                                        radius="xl"
                                    >
                                        <Bell size={20} />
                                    </ActionIcon>
                                </Indicator>
                            </Tooltip>
                        )}

                        {userProfile ? (
                            <UserMenuDropdown profile={userProfile} />
                        ) : (
                            <GuestActions />
                        )}
                    </Group>
                </Group>
            </Container>
        </Box>
    );
}

// Componente de Menu do Usuário
function UserMenuDropdown({ profile }: { profile: UserProfile }) {
    return (
        <Menu position="bottom-end" width={220} shadow="lg">
            <Menu.Target>
                <Group
                    gap="xs"
                    style={{
                        cursor: "pointer",
                        padding: "4px 12px 4px 4px",
                        borderRadius: 24,
                        transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                    }}
                >
                    <Avatar
                        src={profile.avatarUrl || undefined}
                        alt={profile.fullName || undefined}
                        size={36}
                        radius="xl"
                    />
                    <Text c="white" size="sm" fw={500}>
                        {profile.fullName?.split(" ")[0]}
                    </Text>
                    <ChevronDown size={16} color="white" />
                </Group>
            </Menu.Target>

            <Menu.Dropdown>
                <Menu.Label>Minha Conta</Menu.Label>
                <Menu.Item leftSection={<User size={16} />} component={Link} href="/profile">
                    Perfil
                </Menu.Item>
                <Menu.Item leftSection={<Settings size={16} />}>
                    Configurações
                </Menu.Item>

                {profile.role === "admin" && (
                    <>
                        <Menu.Divider />
                        <Menu.Label>Administração</Menu.Label>
                        <Menu.Item component={Link} href="/admin">
                            Painel Admin
                        </Menu.Item>
                    </>
                )}

                <Menu.Divider />
                <Menu.Item
                    color="red"
                    leftSection={<LogOut size={16} />}
                    onClick={() => {
                        // Logout logic
                    }}
                >
                    Sair
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    );
}

// Componente para usuários não logados
function GuestActions() {
    return (
        <Group gap="sm">
            <Button
                component={Link}
                href="/auth/login"
                variant="subtle"
                color="white"
                size="sm"
            >
                Entrar
            </Button>
            <Button
                component={Link}
                href="/auth/register"
                variant="white"
                size="sm"
            >
                Cadastrar
            </Button>
        </Group>
    );
}
