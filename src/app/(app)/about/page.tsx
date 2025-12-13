import { Stack, Title, Text, Skeleton, SimpleGrid } from "@mantine/core";
import { Suspense } from "react";
import {
  AboutStatsSkeleton,
  TeamCardSkeleton,
} from "@/components/features/(app)/about/skeletons";
import {
  AboutSection,
  ContactSection,
  TeamSection,
} from "@/components/features/(app)/about/AboutSections.Server";

export default function AboutPage() {
  return (
    <Stack gap="xl" p="md">
      <Stack gap={0}>
        <Title order={1}>Sobre Nós</Title>
        <Text c="dimmed">Conheça nossa história e equipe</Text>
      </Stack>

      <Suspense fallback={<AboutStatsSkeleton />}>
        <AboutSection />
      </Suspense>

      <Suspense
        fallback={
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <TeamCardSkeleton />
            <TeamCardSkeleton />
          </SimpleGrid>
        }
      >
        <TeamSection />
      </Suspense>

      <Suspense fallback={<Skeleton height={100} />}>
        <ContactSection />
      </Suspense>
    </Stack>
  );
}
