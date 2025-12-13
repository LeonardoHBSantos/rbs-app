import { Stack, Title, Text } from "@mantine/core";

export default function AdminPage() {
  return (
    <Stack>
      <Title order={1}>Visão Geral</Title>
      <Text>Bem-vindo ao painel. Aqui ficarão as métricas principais.</Text>
    </Stack>
  );
}
