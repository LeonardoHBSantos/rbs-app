"use client";

import { Center, Loader, Stack, Text } from "@mantine/core";

export interface LoadingStateProps {
    message?: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    height?: number | string;
}

/**
 * Componente de Loading State reutilizável
 * Usado para indicar carregamento de dados
 */
export function LoadingState({
    message = "Carregando...",
    size = "lg",
    height = 400,
}: LoadingStateProps) {
    return (
        <Center h={height}>
            <Stack align="center" gap="md">
                <Loader size={size} type="dots" />
                {message && (
                    <Text size="sm" c="dimmed">
                        {message}
                    </Text>
                )}
            </Stack>
        </Center>
    );
}
