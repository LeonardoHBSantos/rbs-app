"use client";

import { Box, Container, Grid } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { DesktopSidebar } from "./DesktopSidebar";

interface DesktopLayoutProps {
    children: React.ReactNode;
    showSidebar?: boolean;
}

export function DesktopLayout({
    children,
    showSidebar = true,
}: DesktopLayoutProps) {
    const isLargeScreen = useMediaQuery("(min-width: 1200px)");

    return (
        <Container size="xl" py="xl">
            <Grid gutter="xl">
                {/* Conteúdo Principal */}
                <Grid.Col span={isLargeScreen && showSidebar ? 9 : 12}>
                    {children}
                </Grid.Col>

                {/* Sidebar (apenas em telas grandes) */}
                {isLargeScreen && showSidebar && (
                    <Grid.Col span={3}>
                        <DesktopSidebar />
                    </Grid.Col>
                )}
            </Grid>
        </Container>
    );
}
