"use client";

import { TeamMember } from "@/types/app";
import { Card, Text, Stack } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <Card
      component={Link}
      href={member.slug ? `/host/${member.slug}` : "#"}
      p={0}
      radius="lg"
      withBorder
      shadow="sm"
      style={{ textDecoration: "none", overflow: "hidden" }}
    >
      <Card.Section>
        <div style={{ position: "relative", height: 256 }}>
          <Image
            src={member.imageUrl || "https://via.placeholder.com/200"}
            alt={member.name}
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
      </Card.Section>
      <Stack p="sm" gap={0}>
        <Text fw={500} size="sm">
          {member.name}
        </Text>
        <Text size="xs" c="dimmed">
          {member.role}
        </Text>
      </Stack>
    </Card>
  );
}
