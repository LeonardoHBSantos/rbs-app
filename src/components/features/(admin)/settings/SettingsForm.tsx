"use client";

import {
  TextInput,
  Textarea,
  Button,
  Stack,
  Group,
  Alert,
  Title,
  Fieldset,
  Grid,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { RadioInfo } from "@/types/app";
import { useState, useTransition } from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { updateSettings } from "@/app/(admin)/admin/settings/actions";

interface SettingsFormProps {
  settings: RadioInfo;
}

export function SettingsForm({ settings }: SettingsFormProps) {
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const form = useForm({
    initialValues: {
      radioStreamUrl: settings?.radioStreamUrl || "",
      missionStatement: settings?.missionStatement || "",
      contactAddress: settings?.contactAddress || "",
      contactPhone: settings?.contactPhone || "",
      contactEmail: settings?.contactEmail || "",
      socialInstagram: settings?.socialInstagram || "",
      socialFacebook: settings?.socialFacebook || "",
      socialTwitter: settings?.socialTwitter || "",
      statYears: settings?.statYears || "",
      statAwards: settings?.statAwards || "",
      statOnAir: settings?.statOnAir || "",
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setFormError(null);
    setFormSuccess(null);
    startTransition(async () => {
      const formData = new FormData();

      // Adiciona todos os valores ao FormData
      Object.keys(values).forEach((key) => {
        // @ts-ignore
        formData.append(key, values[key] || "");
      });

      const result = await updateSettings(formData);

      if (result?.error) {
        const errorMsg =
          typeof result.error === "string"
            ? result.error
            : Object.values(result.error).join(", ");
        setFormError(errorMsg);
      } else if (result?.success) {
        setFormSuccess(result.success);
      }
    });
  };

  return (
    <Stack component="form" onSubmit={form.onSubmit(handleSubmit)} pb="xl">
      <Title order={3}>Configurações Gerais</Title>

      <Fieldset legend="Dados da Rádio">
        <Stack>
          <TextInput
            label="URL do Stream da Rádio"
            placeholder="https://..."
            {...form.getInputProps("radioStreamUrl")}
          />
          <Textarea
            label="Missão da Rádio"
            placeholder="Nossa missão é..."
            autosize
            minRows={3}
            {...form.getInputProps("missionStatement")}
          />
        </Stack>
      </Fieldset>

      <Fieldset legend="Estatísticas (para pág. 'Sobre')">
        <Grid>
          <Grid.Col span={4}>
            <TextInput
              label="Anos no Ar"
              {...form.getInputProps("statYears")}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput label="Prêmios" {...form.getInputProps("statAwards")} />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label="Horas no Ar"
              {...form.getInputProps("statOnAir")}
            />
          </Grid.Col>
        </Grid>
      </Fieldset>

      <Fieldset legend="Informações de Contato">
        <Stack>
          <TextInput
            label="Endereço"
            {...form.getInputProps("contactAddress")}
          />
          <TextInput label="Telefone" {...form.getInputProps("contactPhone")} />
          <TextInput label="Email" {...form.getInputProps("contactEmail")} />
        </Stack>
      </Fieldset>

      <Fieldset legend="Redes Sociais (URLs completas)">
        <Stack>
          <TextInput
            label="Instagram"
            {...form.getInputProps("socialInstagram")}
          />
          <TextInput
            label="Facebook"
            {...form.getInputProps("socialFacebook")}
          />
          <TextInput
            label="Twitter (X)"
            {...form.getInputProps("socialTwitter")}
          />
        </Stack>
      </Fieldset>

      {formError && (
        <Alert title="Erro" color="red" icon={<AlertCircle />}>
          {formError}
        </Alert>
      )}

      {formSuccess && (
        <Alert title="Sucesso" color="green" icon={<CheckCircle />}>
          {formSuccess}
        </Alert>
      )}

      <Group justify="flex-end" mt="md">
        <Button type="submit" loading={isPending} size="md">
          Salvar Configurações
        </Button>
      </Group>
    </Stack>
  );
}
