"use client";

import { Avatar, Menu } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { User, LogIn } from "lucide-react";
import { AuthModal } from "./AuthModal";

export function GuestMenu() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <AuthModal opened={opened} onClose={close} />

      <Menu shadow="md" width={200} position="bottom-end">
        <Menu.Target>
          <Avatar
            radius="xl"
            size="md"
            style={{ cursor: "pointer" }}
            variant="filled"
          />
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Label>Convidado</Menu.Label>
          <Menu.Item leftSection={<LogIn size={14} />} onClick={open}>
            Login / Registrar
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </>
  );
}
