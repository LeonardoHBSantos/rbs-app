// src/components/features/player/PlayerExpanded.tsx
"use client";

import { memo } from "react";

import {
    Drawer,
    ScrollArea,
    ActionIcon,
    Text,
    Badge,
    Stack,
    Slider,
    Group,
    Paper,
    Box,
    CloseButton,
    Modal,
} from "@mantine/core";
import Image from "next/image";
import { Play, Pause, Clock, Calendar, Radio } from "lucide-react";
import { Program } from "@/types/app";
import { useAppDispatch } from "@/lib/redux/hooks";
import { setVolume } from "@/lib/redux/slyce/playerSlice";
import { useMediaQuery } from "@mantine/hooks";
import { theme } from "@/lib/theme/theme";

// ... (Função formatTime)
function formatTime(timeString: string) {
    if (!timeString) return "??:??";
    const [hours, minutes] = timeString.split(":");
    return `${hours}:${minutes}`;
}

interface PlayerExpandedProps {
    isOpen: boolean;
    onClose: () => void;
    isPlaying: boolean;
    onTogglePlay: () => void;
    currentProgram: Program;
    nextProgram: Program | null;
    fullDaySchedule: Program[];
    initialVolume: number;
}

// 2. Extraímos o conteúdo do player para um componente interno
//    para não duplicar código entre o Modal e o Drawer.
const PlayerContent = ({
    onClose,
    currentProgram,
    isPlaying,
    onTogglePlay,
    initialVolume,
    handleVolumeChange,
    nextProgram,
    fullDaySchedule,
}: Omit<PlayerExpandedProps, "isOpen"> & {
    handleVolumeChange: (value: number) => void;
}) => (
    <>
        <Group justify="space-between" align="center" p="md">
            <Text fw={500} size="lg">
                {currentProgram ? "Tocando Agora" : "Nossa Rádio"}
            </Text>
            <CloseButton onClick={onClose} variant="default" radius="xl" />
        </Group>

        <ScrollArea
            // No Modal, a altura é automática, mas no Drawer (mobile) precisamos limitá-la
            h={{ base: "calc(95dvh - 60px)", sm: "auto" }}
            mah={{ sm: "70dvh" }} // Altura máxima para o ScrollArea dentro do Modal
            p={0}
            m={0}
            type="never"
        >
            <Stack p="md" gap="lg">
                <Box pos="relative">
                    <Box
                        style={{
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1 / 1",
                            borderRadius: "var(--mantine-radius-lg)",
                            overflow: "hidden",
                            boxShadow: "var(--mantine-shadow-xl)",
                        }}
                    >
                        <Image
                            src={currentProgram.imageUrl || "/assets/logo.png"}
                            alt={currentProgram.programName || "Program cover"}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            style={{ objectFit: "cover" }}
                        />
                    </Box>
                    {currentProgram && (
                        <Badge
                            color="red"
                            leftSection={
                                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            }
                            pos="absolute"
                            top={16}
                            left={16}
                            size="lg"
                        >
                            AO VIVO
                        </Badge>
                    )}
                </Box>

                {/* Info do Programa */}
                <Stack gap={4}>
                    <Text size="xl" fw={700}>
                        {currentProgram.programName}
                    </Text>
                    <Text c="dimmed">{currentProgram.hostName}</Text>
                    <Group gap="xs" c="dimmed">
                        <Clock size={16} />
                        <Text size="sm">
                            {formatTime(currentProgram.startTime)} -{" "}
                            {formatTime(currentProgram.endTime)}
                        </Text>
                    </Group>
                </Stack>

                <Group justify="center" py="md">
                    <ActionIcon onClick={onTogglePlay} size={64} radius="xl">
                        {isPlaying ? (
                            <Pause size={32} fill="currentColor" />
                        ) : (
                            <Play size={32} fill="currentColor" />
                        )}
                    </ActionIcon>

                    <Slider
                        defaultValue={initialVolume * 100}
                        onChange={handleVolumeChange}
                        style={{ flex: 1 }}
                        color="blue"
                        thumbSize={16}
                        max={100}
                        min={0}
                    />
                </Group>

                {/* Próximo Programa (Dinâmico) */}
                {nextProgram && (
                    <Stack gap="xs">
                        <Text fw={500}>Próximo Programa</Text>
                        <Paper withBorder p="md" radius="lg">
                            <Group wrap="nowrap">
                                <Box
                                    style={{
                                        position: "relative",
                                        width: 80,
                                        height: 80,
                                        borderRadius: "var(--mantine-radius-md)",
                                        overflow: "hidden",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Image
                                        src={nextProgram.imageUrl || "/assets/logo.png"}
                                        alt={nextProgram.programName || "Next program"}
                                        fill
                                        sizes="80px"
                                        style={{ objectFit: "cover" }}
                                    />
                                </Box>
                                <Stack gap={0}>
                                    <Text size="sm" fw={500}>
                                        {nextProgram.programName}
                                    </Text>
                                    <Text size="xs" c="dimmed">
                                        {nextProgram.hostName}
                                    </Text>
                                    <Group gap="xs" c="dimmed" mt="xs">
                                        <Clock size={14} />
                                        <Text size="xs">{formatTime(nextProgram.startTime)}</Text>
                                    </Group>
                                </Stack>
                            </Group>
                        </Paper>
                    </Stack>
                )}

                {/* Programação de Hoje (Dinâmica) */}
                <Stack gap="sm">
                    <Group justify="space-between">
                        <Text fw={500}>Programação de Hoje</Text>
                        <Group gap="xs" c="dimmed">
                            <Calendar size={14} />
                            <Text size="xs">{new Date().toLocaleDateString("pt-BR")}</Text>
                        </Group>
                    </Group>
                    <Stack gap="xs">
                        {fullDaySchedule.map((item) => (
                            <ScheduleItem
                                key={item.programName}
                                time={`${formatTime(item.startTime)} - ${formatTime(
                                    item.endTime
                                )}`}
                                program={item.programName || "Programa"}
                                isActive={item.programName === currentProgram?.programName}
                            />
                        ))}
                    </Stack>
                </Stack>
            </Stack>
        </ScrollArea>
    </>
);

export function PlayerExpanded(props: PlayerExpandedProps) {
    const dispatch = useAppDispatch();
    const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints?.sm})`);

    const handleVolumeChange = (value: number) => {
        dispatch(setVolume(value / 100));
    };

    const contentProps = { ...props, handleVolumeChange };

    // 3. Renderização condicional
    if (isDesktop) {
        return (
            <Modal
                opened={props.isOpen}
                onClose={props.onClose}
                centered
                size="md"
                withCloseButton={false}
                padding={0}
                radius="lg"
            >
                <PlayerContent {...contentProps} />
            </Modal>
        );
    }

    return (
        <Drawer
            opened={props.isOpen}
            onClose={props.onClose}
            position="bottom"
            size="100dvh"
            withCloseButton={false}
            p={0}
        >
            <PlayerContent {...contentProps} />
        </Drawer>
    );
}

// Sub-componente (Sem alteração)
// Sub-componente
const ScheduleItem = memo(function ScheduleItem({
    time,
    program,
    isActive = false,
}: {
    time: string;
    program: string;
    isActive?: boolean;
}) {
    return (
        <Paper p="sm" radius="lg" withBorder>
            <Group justify="space-between">
                <Group gap="sm">
                    {isActive && <Radio size={16} color="var(--mantine-color-blue-6)" />}
                    <Text size="sm" fw={500}>
                        {program}
                    </Text>
                </Group>
                <Text size="xs">{time}</Text>
            </Group>
        </Paper>
    );
});
