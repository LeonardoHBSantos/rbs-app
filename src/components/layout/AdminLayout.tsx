"use client";

import React from "react";
import {
  ActionIcon,
  AppShell,
  Box,
  Group,
  NavLink,
  ScrollArea,
  Stack,
  Text,
  Divider,
  useMantineColorScheme,
  Burger,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  LayoutDashboard,
  Newspaper,
  Youtube,
  Users,
  Calendar,
  Gift,
  BadgePercent,
  Settings,
  Bell,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserMenu } from "../auth/UserMenu";
import { UserProfile } from "@/types/app";
import { Logo } from "../core/Logo";

const navLinks = [
  { href: "/admin", label: "Visão Geral", icon: LayoutDashboard },
  { href: "/admin/news", label: "Notícias e Cat.", icon: Newspaper },
  { href: "/admin/lives", label: "Lives (YouTube)", icon: Youtube },
  { href: "/admin/schedule", label: "Programação Rádio", icon: Calendar },
  { href: "/admin/team", label: "Equipe (Locutores)", icon: Users },
  { href: "/admin/raffles", label: "Sorteios", icon: Gift },
  { href: "/admin/ads", label: "Anúncios (Banners)", icon: BadgePercent },
  { href: "/admin/settings", label: "Config. da Rádio", icon: Settings },
];

export function AdminLayout({
  children,
  profile,
}: {
  children: React.ReactNode;
  profile: UserProfile;
}) {
  const pathname = usePathname();
  const { colorScheme } = useMantineColorScheme();
  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] = useDisclosure();

  if (!profile) {
    return null;
  }

  const navbarBg = colorScheme === "dark"
    ? "linear-gradient(180deg, #1a1b1e 0%, #141517 100%)"
    : "linear-gradient(180deg, #0c2291 0%, #041a75 100%)";

  return (
    <AppShell
      header={{ height: 70 }}
      navbar={{
        width: 280,
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened },
      }}
      padding={{ base: "sm", sm: "md" }}
    >
      <AppShell.Header bg="primary" withBorder={false}>
        <Group px={{ base: "md", sm: "lg" }} h="100%" justify="space-between">
          <Group gap="sm">
            <Burger
              opened={mobileOpened}
              onClick={toggleMobile}
              hiddenFrom="sm"
              size="sm"
              color="white"
            />
            <Logo />
          </Group>
          <Group gap="sm">
            <ActionIcon
              variant="transparent"
              color="white"
              size="lg"
              radius="xl"
              aria-label="Notifications"
            >
              <Bell size={22} />
            </ActionIcon>
            <UserMenu profile={profile} />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p={0} withBorder={false}>
        <Box
          style={{
            background: navbarBg,
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box p="md" pb="xs">
            <Text
              size="xs"
              fw={600}
              c={colorScheme === "dark" ? "dimmed" : "white"}
              opacity={colorScheme === "dark" ? 1 : 0.7}
              tt="uppercase"
              mb="xs"
            >
              Painel Administrativo
            </Text>
            <Divider color={colorScheme === "dark" ? "dark.4" : "rgba(255, 255, 255, 0.1)"} />
          </Box>

          <ScrollArea style={{ flex: 1 }} px="md">
            <Stack gap="xs" pb="md">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.href}
                    component={Link}
                    href={link.href}
                    label={link.label}
                    leftSection={<Icon size={20} />}
                    active={isActive}
                    variant="subtle"
                    color={colorScheme === "dark" ? "blue" : "white"}
                    c={
                      colorScheme === "dark"
                        ? isActive ? "blue.4" : "gray.4"
                        : isActive ? "white" : "rgba(255, 255, 255, 0.8)"
                    }
                    onClick={closeMobile}
                    style={{
                      borderRadius: "8px",
                      fontWeight: isActive ? 600 : 400,
                      transition: "all 0.2s ease",
                    }}
                    styles={{
                      root: {
                        "&:hover": {
                          backgroundColor: colorScheme === "dark"
                            ? "rgba(66, 99, 235, 0.1)"
                            : "rgba(255, 255, 255, 0.12)",
                        },
                        "&[data-active]": {
                          backgroundColor: colorScheme === "dark"
                            ? "rgba(66, 99, 235, 0.15)"
                            : "rgba(255, 255, 255, 0.2)",
                          fontWeight: 600,
                        },
                      },
                      label: {
                        fontSize: "14px",
                      },
                    }}
                  />
                );
              })}
            </Stack>
          </ScrollArea>

          <Box p="md" pt="xs">
            <Divider color={colorScheme === "dark" ? "dark.4" : "rgba(255, 255, 255, 0.1)"} mb="xs" />
            <Text
              size="xs"
              c={colorScheme === "dark" ? "dimmed" : "white"}
              opacity={colorScheme === "dark" ? 1 : 0.6}
              ta="center"
            >
              v1.0.0 - Admin Panel
            </Text>
          </Box>
        </Box>
      </AppShell.Navbar>

      <AppShell.Main>
        <Box maw={1400} mx="auto">
          {children}
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
