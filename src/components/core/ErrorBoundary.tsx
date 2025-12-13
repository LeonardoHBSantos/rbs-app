"use client";

import { Component, ReactNode } from "react";
import { Center, Stack, Text, Button, Code } from "@mantine/core";
import { AlertTriangle } from "lucide-react";

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

/**
 * Error Boundary para capturar erros em componentes React
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Center h="100vh">
                    <Stack align="center" gap="lg" maw={600} p="xl">
                        <AlertTriangle size={64} color="var(--mantine-color-red-6)" />

                        <Stack align="center" gap="xs">
                            <Text size="xl" fw={600}>
                                Algo deu errado
                            </Text>
                            <Text size="sm" c="dimmed" ta="center">
                                Ocorreu um erro inesperado. Por favor, recarregue a página.
                            </Text>
                        </Stack>

                        {process.env.NODE_ENV === "development" && this.state.error && (
                            <Code block mt="md">
                                {this.state.error.toString()}
                            </Code>
                        )}

                        <Button
                            onClick={() => window.location.reload()}
                            variant="filled"
                            mt="md"
                        >
                            Recarregar Página
                        </Button>
                    </Stack>
                </Center>
            );
        }

        return this.props.children;
    }
}
