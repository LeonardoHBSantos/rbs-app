// src/components/layout/MiniPlayer.tsx
"use client";

import { Paper, Group, Text, ActionIcon, Box } from "@mantine/core";
import { Play, Pause } from "lucide-react";
import Image from "next/image";
import { Program } from "@/types/app";
import { memo } from "react";

interface MiniPlayerProps {
  program: Program | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onExpand: () => void;
}

export const MiniPlayer = memo(function MiniPlayer({
  program,
  isPlaying,
  onTogglePlay,
  onExpand,
}: MiniPlayerProps) {
  const displayProgram: Program = program || {
    id: 0,
    programName: "Rádio Bom Sucesso",
    hostName: "A voz do Vale",
    startTime: "00:00:00",
    endTime: "23:59:59",
    imageUrl: "/assets/logo.png",
  };

  return (
    <Paper
      onClick={onExpand}
      p="xs"
      bg="primary"
      radius={0}
      withBorder={false}
      style={{
        cursor: "pointer",
      }}
    >
      <Group justify="space-between" wrap="nowrap">
        <Box
          style={{
            position: "relative",
            width: 48,
            height: 48,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <Image
            src={displayProgram.imageUrl || "/assets/logo.png"}
            alt={displayProgram.programName || "Program cover"}
            fill
            sizes="48px"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Text fw={500} size="sm" truncate c="white">
            {displayProgram.programName}
          </Text>
          <Text c="blue.1" size="xs" truncate>
            {displayProgram.hostName}
          </Text>
        </Box>

        <ActionIcon
          onClick={(e) => {
            e.stopPropagation();
            onTogglePlay();
          }}
          variant="white"
          size="lg"
          radius="xl"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </ActionIcon>
      </Group>
    </Paper>
  );
});
