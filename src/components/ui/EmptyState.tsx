"use client";

import { Center, Stack, Text, Button } from "@mantine/core";
import { Inbox, Search, AlertCircle, LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export interface EmptyStateProps {
    title: string;
    description?: string;
    icon?: "inbox" | "search" | "alert" | LucideIcon;
    action?: {
        label: string;
        onClick: () => void;
    };
    height?: number | string;
    children?: ReactNode;
}

const defaultIcons = {
    inbox: Inbox,
    search: Search,
    alert: AlertCircle,
};

export function EmptyState({
    title,
    description,
    icon = "inbox",
    action,
    height = 400,
    children,
}: EmptyStateProps) {
    const Icon = typeof icon === "string" ? defaultIcons[icon] : icon;

    return (
        <Center h={height}>
            <Stack align="center" gap="md" maw={400}>
                <Icon size={64} strokeWidth={1.5} opacity={0.3} />

                <Stack align="center" gap="xs">
                    <Text size="lg" fw={600}>
                        {title}
                    </Text>

                    {description && (
                        <Text size="sm" c="dimmed" ta="center">
                            {description}
                        </Text>
                    )}
                </Stack>

                {action && (
                    <Button onClick={action.onClick} variant="light" mt="md">
                        {action.label}
                    </Button>
                )}

                {children}
            </Stack>
        </Center>
    );
}
