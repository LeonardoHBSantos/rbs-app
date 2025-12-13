"use client";

import {
    Paper,
    Container,
    Group,
    Stack,
    Text,
    ActionIcon,
    Slider,
    Box,
    Badge,
    Tooltip,
    Progress,
    Transition,
} from "@mantine/core";
import {
    Play,
    Pause,
    Volume2,
    VolumeX,
    Maximize2,
    Heart,
    Share2,
    Radio as RadioIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Program } from "@/types/app";
import Image from "next/image";
import { calculateProgramProgress } from "@/lib/utils/schedule";

interface DesktopPlayerProps {
    program: Program;
    isPlaying: boolean;
    onTogglePlay: () => void;
    onExpand: () => void;
    volume: number;
    onVolumeChange: (value: number) => void;
}

export function DesktopPlayer({
    program,
    isPlaying,
    onTogglePlay,
    onExpand,
    volume,
    onVolumeChange,
}: DesktopPlayerProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [listeners, setListeners] = useState(1247);
    const [showVolumeSlider, setShowVolumeSlider] = useState(false);
    const [progress, setProgress] = useState(0);

    // Atualizar progresso e ouvintes
    useEffect(() => {
        const updateProgress = () => {
            setProgress(calculateProgramProgress(program));
        };

        updateProgress();
        const interval = setInterval(() => {
            updateProgress();
            if (isPlaying) {
                setListeners((prev) => prev + Math.floor(Math.random() * 10 - 5));
            }
        }, 30000);

        return () => clearInterval(interval);
    }, [program, isPlaying]);

    return (
        <Paper
            style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                height: 80,
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.3)",
            }}
        >
            {/* Barra de Progresso do Programa */}
            <Progress
                value={progress}
                size={3}
                color="blue.4"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                }}
                styles={{
                    root: {
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                    },
                }}
            />

            <Container size="xl" h="100%">
                <Group justify="space-between" h="100%" wrap="nowrap" gap="xl">
                    {/* Informações do Programa */}
                    <Group
                        gap="md"
                        onClick={onExpand}
                        style={{
                            cursor: "pointer",
                            flex: 1,
                            minWidth: 0,
                        }}
                    >
                        {/* Capa do Programa com Animação */}
                        <Box
                            style={{
                                position: "relative",
                                width: 64,
                                height: 64,
                                borderRadius: 8,
                                overflow: "hidden",
                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                            }}
                        >
                            <Image
                                src={program.imageUrl || "/assets/logo.png"}
                                alt={program.programName || "Program cover"}
                                fill
                                sizes="64px"
                                style={{ objectFit: "cover" }}
                            />

                            {/* Overlay de Pulsação quando tocando */}
                            {isPlaying && (
                                <Box
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        background:
                                            "linear-gradient(45deg, rgba(59, 130, 246, 0.4), rgba(147, 51, 234, 0.4))",
                                        animation: "pulse 2s ease-in-out infinite",
                                    }}
                                />
                            )}

                            {/* Ícone de Rádio */}
                            <Box
                                style={{
                                    position: "absolute",
                                    bottom: 4,
                                    right: 4,
                                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                                    borderRadius: 4,
                                    padding: 2,
                                }}
                            >
                                <RadioIcon size={12} color="white" />
                            </Box>
                        </Box>

                        {/* Informações Textuais */}
                        <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                            <Group gap="xs">
                                <Text
                                    fw={600}
                                    size="sm"
                                    c="white"
                                    truncate
                                    style={{ maxWidth: 300 }}
                                >
                                    {program.programName}
                                </Text>
                                <Badge
                                    size="xs"
                                    variant="dot"
                                    color="green"
                                    styles={{
                                        root: {
                                            backgroundColor: "rgba(34, 197, 94, 0.2)",
                                            color: "#4ade80",
                                            border: "1px solid rgba(34, 197, 94, 0.3)",
                                        },
                                    }}
                                >
                                    AO VIVO
                                </Badge>
                            </Group>

                            <Text c="blue.3" size="xs" truncate>
                                {program.hostName}
                            </Text>

                            <Group gap="xs">
                                <Text c="dimmed" size="xs">
                                    {listeners.toLocaleString()} ouvintes
                                </Text>
                                <Text c="dimmed" size="xs">
                                    •
                                </Text>
                                <Text c="dimmed" size="xs">
                                    {program.startTime} - {program.endTime}
                                </Text>
                            </Group>
                        </Stack>
                    </Group>

                    {/* Controles Centrais */}
                    <Group gap="xl" justify="center" style={{ flex: 1 }}>
                        <ActionIcon
                            onClick={onTogglePlay}
                            variant="filled"
                            color="white"
                            size={56}
                            radius="xl"
                            style={{
                                boxShadow: "0 4px 16px rgba(255, 255, 255, 0.3)",
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "scale(1.05)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "scale(1)";
                            }}
                        >
                            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                        </ActionIcon>
                    </Group>

                    {/* Controles Laterais */}
                    <Group gap="md" justify="flex-end" style={{ flex: 1 }}>
                        {/* Favoritar */}
                        <Tooltip label={isFavorite ? "Remover dos favoritos" : "Favoritar"}>
                            <ActionIcon
                                variant="subtle"
                                color={isFavorite ? "red" : "white"}
                                size="lg"
                                onClick={() => setIsFavorite(!isFavorite)}
                                style={{
                                    transition: "all 0.2s",
                                }}
                            >
                                <Heart
                                    size={20}
                                    fill={isFavorite ? "currentColor" : "none"}
                                    style={{
                                        transition: "all 0.2s",
                                    }}
                                />
                            </ActionIcon>
                        </Tooltip>

                        {/* Compartilhar */}
                        <Tooltip label="Compartilhar">
                            <ActionIcon variant="subtle" color="white" size="lg">
                                <Share2 size={20} />
                            </ActionIcon>
                        </Tooltip>

                        {/* Controle de Volume */}
                        <Group
                            gap="xs"
                            style={{ minWidth: 150 }}
                            onMouseEnter={() => setShowVolumeSlider(true)}
                            onMouseLeave={() => setShowVolumeSlider(false)}
                        >
                            <ActionIcon
                                variant="subtle"
                                color="white"
                                size="sm"
                                onClick={() => onVolumeChange(volume === 0 ? 0.75 : 0)}
                            >
                                {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                            </ActionIcon>

                            <Transition
                                mounted={showVolumeSlider}
                                transition="slide-right"
                                duration={200}
                            >
                                {(styles) => (
                                    <Slider
                                        style={{ ...styles, flex: 1 }}
                                        value={volume * 100}
                                        onChange={(v) => onVolumeChange(v / 100)}
                                        color="white"
                                        size="sm"
                                        styles={{
                                            thumb: {
                                                backgroundColor: "white",
                                                border: "2px solid rgba(59, 130, 246, 0.5)",
                                            },
                                            track: {
                                                backgroundColor: "rgba(255, 255, 255, 0.2)",
                                            },
                                        }}
                                    />
                                )}
                            </Transition>
                        </Group>

                        {/* Expandir */}
                        <Tooltip label="Expandir player">
                            <ActionIcon
                                variant="subtle"
                                color="white"
                                size="lg"
                                onClick={onExpand}
                            >
                                <Maximize2 size={20} />
                            </ActionIcon>
                        </Tooltip>
                    </Group>
                </Group>
            </Container>

            {/* CSS para animação de pulsação */}
            <style jsx global>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
        </Paper>
    );
}
