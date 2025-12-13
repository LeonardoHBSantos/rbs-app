"use client";

import { Avatar, Menu, useMantineColorScheme, Switch } from "@mantine/core";
import { Settings, User, LogOut, LayoutDashboard, Home, Moon, Sun } from "lucide-react";
import { useTransition } from "react";
import { UserProfile } from "@/types/app";
import Link from "next/link";
import { logout } from "@/app/(app)/auth/actions";
import { usePathname } from "next/navigation";

function getInitials(name: string | null) {
  if (!name) return "?";
  const names = name.split(" ");
  const first = names[0]?.[0] || "";
  const last = names.length > 1 ? names[names.length - 1]?.[0] : "";
  return `${first}${last}`.toUpperCase();
}

export function UserMenu({ profile }: { profile: UserProfile }) {
  const [isPending, startTransition] = useTransition();
  const { colorScheme, setColorScheme } = useMantineColorScheme();

  const handleLogout = () => {
    startTransition(() => {
      logout();
    });
  };

  const toggleColorScheme = () => {
    setColorScheme(colorScheme === "dark" ? "light" : "dark");
  };

  const canAccessAdmin = profile.role === "admin" || profile.role === "editor";

  return (
    <Menu shadow="md" width={220} position="bottom-end">
      <Menu.Target>
        <Avatar
          src={profile.avatarUrl}
          radius="xl"
          size="md"
          style={{ cursor: "pointer" }}
          variant="white"
        >
          {getInitials(profile.fullName)}
        </Avatar>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>{profile.fullName || "Usuário"}</Menu.Label>
        <Menu.Divider />

        <Menu.Item leftSection={<User size={16} />}>
          Perfil
        </Menu.Item>
        <Menu.Item leftSection={<Settings size={16} />}>
          Configurações
        </Menu.Item>

        <Menu.Divider />

        <Menu.Item
          closeMenuOnClick={false}
          leftSection={colorScheme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
          rightSection={
            <Switch
              checked={colorScheme === "dark"}
              onChange={toggleColorScheme}
              size="sm"
              onLabel={<Moon size={12} />}
              offLabel={<Sun size={12} />}
            />
          }
        >
          Modo {colorScheme === "dark" ? "Escuro" : "Claro"}
        </Menu.Item>

        {canAccessAdmin && (
          <>
            <Menu.Divider />
            {usePathname().startsWith("/admin") ? (
              <Menu.Item
                component={Link}
                href="/"
                leftSection={<Home size={16} />}
              >
                Voltar ao App
              </Menu.Item>
            ) : (
              <Menu.Item
                component={Link}
                href="/admin"
                leftSection={<LayoutDashboard size={16} />}
              >
                Painel de Controle
              </Menu.Item>
            )}
          </>
        )}

        <Menu.Divider />
        <Menu.Item
          color="red"
          leftSection={<LogOut size={16} />}
          onClick={handleLogout}
          disabled={isPending}
        >
          Sair
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
