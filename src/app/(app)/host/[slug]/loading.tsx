"use client";
import { Skeleton, Stack, Group, Box, Paper, SimpleGrid } from "@mantine/core";

export default function HostLoading() {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
      <Box>
        <Stack align="center" gap="md">
          <Skeleton height={150} width={150} radius="xl" />
          <Skeleton height={24} width={200} />
        </Stack>
      </Box>

      <Box>
        <Stack gap="lg">
          <Skeleton height={20} width={100} />
          <Skeleton height={16} width="80%" />
          <Skeleton height={16} width="70%" />
          <Skeleton height={16} width="90%" />
          <Skeleton height={16} width="80%" />
          <Skeleton height={16} width="70%" />

          <Skeleton height={20} width={100} mt="md" />
          <Skeleton height={24} width={24} />

          <Skeleton height={20} width={100} mt="md" />
          <Skeleton height={30} width="100%" />

          <Skeleton height={20} width={100} mt="md" />
          <Paper withBorder p="md" radius="md">
            <Skeleton height={16} width="100%" />
            <Skeleton height={16} width="100%" mt="sm" />
          </Paper>
        </Stack>
      </Box>
    </SimpleGrid>
  );
}
