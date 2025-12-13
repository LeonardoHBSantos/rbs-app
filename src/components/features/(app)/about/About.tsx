"use client";

import { RadioInfo } from "@/types/app";
import {
  Card,
  Stack,
  Title,
  Text,
  Group,
  ThemeIcon,
  Image,
} from "@mantine/core";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Radio,
  Twitter,
} from "lucide-react";

interface AboutProps {
  radioInfo: RadioInfo;
}

export function About({ radioInfo }: AboutProps) {
  return (
    <Card
      p={0}
      radius="xl"
      shadow="lg"
      variant="gradient"
      style={{ overflow: "hidden" }}
    >
      <Card.Section>
        <Image
          src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=300&fit=crop"
          alt="Radio Station"
          h={192}
          opacity={0.3}
        />
      </Card.Section>
      <Stack
        p="lg"
        gap="md"
        style={{ marginTop: -192, position: "relative", zIndex: 10 }}
      >
        <Group>
          <ThemeIcon
            radius="xl"
            size={64}
            color="rgba(255,255,255,0.2)"
            variant="filled"
            style={{ backdropFilter: "blur(4px)" }}
          >
            <Radio size={32} color="white" />
          </ThemeIcon>
          <Stack gap={0}>
            <Title order={2} c="white">
              Rádio FM
            </Title>
            <Text c="white" opacity={0.8} size="sm">
              Sua música, sua rádio
            </Text>
          </Stack>
        </Group>
        <Text c="white" opacity={0.9} size="sm">
          {radioInfo.missionStatement}
        </Text>
      </Stack>
    </Card>
  );
}
