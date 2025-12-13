import { ScheduleForm } from "@/components/features/(admin)/schedule/ScheduleForm";
import { Title, Stack } from "@mantine/core";

export default function NewSchedulePage() {
  return (
    <Stack>
      <Title order={2}>Adicionar Programa à Grade</Title>
      <ScheduleForm />
    </Stack>
  );
}
