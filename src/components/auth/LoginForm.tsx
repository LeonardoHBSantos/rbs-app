// src/components/auth/LoginForm.tsx
"use client";

import {
  Stack,
  TextInput,
  PasswordInput,
  Button,
  Alert,
  Text, // Importar Text
  Anchor, // Importar Anchor (para o link)
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState, useTransition } from "react";
import { AlertCircle } from "lucide-react";
import { login } from "@/app/(app)/auth/actions";
import { LoginSchema, zodResolver } from "@/lib/validators";

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const form = useForm({
    initialValues: { email: "", password: "" },
    validate: zodResolver(LoginSchema),
  });

  const handleSubmit = (values: typeof form.values) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("email", values.email);
      formData.append("password", values.password);

      const result = await login(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        {error && (
          <Alert
            color="red"
            title="Erro no Login"
            icon={<AlertCircle />}
            onClose={() => setError(null)}
            withCloseButton
          >
            {error}
          </Alert>
        )}
        <TextInput
          required
          label="Email"
          placeholder="seu@email.com"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          required
          label="Senha"
          placeholder="Sua senha"
          {...form.getInputProps("password")}
        />
        <Button type="submit" loading={isPending}>
          Entrar
        </Button>

        <Text size="sm" ta="center" mt="sm">
          Deseja criar sua conta?{" "}
          <Anchor component="button" type="button" onClick={onSwitchToRegister}>
            Clique aqui
          </Anchor>
        </Text>
      </Stack>
    </form>
  );
}
