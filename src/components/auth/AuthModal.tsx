// src/components/auth/AuthModal.tsx
"use client";

import { Modal, Stack, Title } from "@mantine/core";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";

interface AuthModalProps {
  opened: boolean;
  onClose: () => void;
}

export function AuthModal({ opened, onClose }: AuthModalProps) {
  // 1. Estado para controlar qual formulário exibir
  const [view, setView] = useState<"login" | "register">("login");
  const [parent] = useAutoAnimate();

  // 2. Reseta para a view de 'login' sempre que o modal for fechado
  const handleClose = () => {
    setView("login");
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      transitionProps={{ transition: "fade", duration: 200 }}
    >
      <Stack ref={parent}>
        {view === "login" ? (
          <>
            <Title order={3} ta="center">
              Login
            </Title>
            {/* 3. Passa a função para mudar a view */}
            <LoginForm onSwitchToRegister={() => setView("register")} />
          </>
        ) : (
          <>
            <Title order={3} ta="center">
              Criar Conta
            </Title>
            {/* 4. Passa a função para mudar a view */}
            <RegisterForm onSwitchToLogin={() => setView("login")} />
          </>
        )}
      </Stack>
    </Modal>
  );
}
