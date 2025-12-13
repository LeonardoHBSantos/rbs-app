"use client";
import { HostProfile } from "@/types/app";
import {
  Avatar,
  Title,
  Text,
  Stack,
  Grid,
  Group,
  Blockquote,
  ActionIcon,
  Paper,
} from "@mantine/core";
import { Instagram } from "lucide-react";

function DetailItem({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <Group
      gap="xs"
      style={{ borderBottom: "1px solid var(--mantine-color-gray-2)" }}
      pb="sm"
    >
      <Text fw={500} size="sm" w={120}>
        {label}:
      </Text>
      <Text size="sm" c="dimmed">
        {value}
      </Text>
    </Group>
  );
}

export function HostDetailClient({ profile }: { profile: HostProfile }) {
  return (
    <Paper p="md" radius="lg" withBorder>
      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Stack align="center" gap="md">
            <Avatar
              src={profile.imageUrl}
              size={150}
              radius="xl"
              alt={profile.name || "Foto do Locutor"}
            />
            <Title order={2} ta="center">
              {profile.name}
            </Title>
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 8 }}>
          <Stack gap="md">
            <Title order={4}>Detalhes</Title>
            <DetailItem label="Nascimento" value={profile.birthDate} />
            <DetailItem
              label="Música Preferida"
              value={profile.favoriteMusic}
            />

            <Text size="sm" c="dimmed">
              <Text fw={500} size="sm" component="span" c="dark">
                Biografia:
              </Text>{" "}
              {profile.biography}
            </Text>

            <DetailItem
              label="Programas"
              value={profile.programs?.join(", ") || null}
            />
            <DetailItem label="Horários" value={profile.scheduleInfo} />

            {profile.socialInstagram && (
              <>
                <Title order={4} mt="md">
                  Redes Sociais
                </Title>
                <ActionIcon
                  component="a"
                  href={profile.socialInstagram}
                  target="_blank"
                  variant="default"
                  size="lg"
                >
                  <Instagram size={20} />
                </ActionIcon>
              </>
            )}

            {profile.audioClipUrl && (
              <>
                <Title order={4} mt="md">
                  Áudio de Apresentação
                </Title>
                <audio
                  controls
                  src={profile.audioClipUrl}
                  style={{ width: "100%" }}
                >
                  Seu navegador não suporta áudio.
                </audio>
              </>
            )}

            {profile.quote && (
              <>
                <Title order={4} mt="md">
                  Frase
                </Title>
                <Blockquote color="blue" radius="md">
                  {profile.quote}
                </Blockquote>
              </>
            )}
          </Stack>
        </Grid.Col>
      </Grid>
    </Paper>
  );
}
