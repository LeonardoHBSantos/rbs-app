import { RaffleForm } from "@/components/features/(admin)/raffles/RaffleForm";
import { Title, Stack } from "@mantine/core";

export default function NewRafflePage() {
  return (
    <Stack>
      <Title order={2}>Novo Sorteio</Title>
      <RaffleForm />
    </Stack>
  );
}
