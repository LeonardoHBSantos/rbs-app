"use client";

import {
  Stack,
  TextInput,
  PasswordInput,
  Button,
  Alert,
  Text, // Importar Text
  Anchor,
  Input, // Importar Anchor
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState, useTransition } from "react";
import { signup } from "@/app/(app)/auth/actions";
import { AlertCircle } from "lucide-react";
import { IMaskInput } from "react-imask";
import { RegisterSchema, zodResolver } from "@/lib/validators";

// 1. Definir a nova prop
interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const form = useForm({
    initialValues: {
      fullName: "",
      cpf: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "", // Adicionado confirmPassword
    },
    validate: zodResolver(RegisterSchema),
  });

  const handleSubmit = (values: typeof form.values) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("fullName", values.fullName);
      formData.append("cpf", values.cpf.replace(/\D/g, ""));
      formData.append("phone", values.phone.replace(/\D/g, ""));
      formData.append("email", values.email);
      formData.append("password", values.password);

      const result = await signup(formData);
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
            title="Erro no Cadastro"
            icon={<AlertCircle />}
            onClose={() => setError(null)}
            withCloseButton
          >
            {error}
          </Alert>
        )}
        <TextInput
          required
          label="Nome Completo"
          {...form.getInputProps("fullName")}
        />
        <Input.Wrapper label="CPF" required>
          <Input
            component={IMaskInput} // Usa o componente de máscara
            mask="000.000.000-00" // Define a máscara de CPF
            placeholder="000.000.000-00"
            required
            {...form.getInputProps("cpf")}
          />
        </Input.Wrapper>

        {/* 4. Campo de Telefone com Máscara */}
        <Input.Wrapper label="Telefone">
          <Input
            component={IMaskInput}
            mask="(00) 00000-0000" // Máscara de celular
            placeholder="(00) 00000-0000"
            {...form.getInputProps("phone")}
          />
        </Input.Wrapper>
        <TextInput
          required
          label="Email"
          type="email"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          required
          label="Senha"
          {...form.getInputProps("password")}
        />
        <PasswordInput
          required
          label="Confirmar Senha"
          {...form.getInputProps("confirmPassword")}
        />
        <Button type="submit" loading={isPending}>
          Criar Conta
        </Button>

        {/* 2. Adicionar o texto para trocar de formulário */}
        <Text size="sm" ta="center" mt="sm">
          Já tem uma conta?{" "}
          <Anchor component="button" type="button" onClick={onSwitchToLogin}>
            Clique aqui
          </Anchor>
        </Text>
      </Stack>
    </form>
  );
}
