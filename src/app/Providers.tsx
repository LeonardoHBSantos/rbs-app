"use client";

import React from "react";
import { MantineProvider } from "@mantine/core";
import { theme } from "@/lib/theme/theme";
import { cssVariableResolver } from "@/lib/theme/cssVariableResolver";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import ReduxProvider from "@/lib/redux/ReduxProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider>
      <MantineProvider
        theme={theme}
        cssVariablesResolver={cssVariableResolver}
        defaultColorScheme="auto"
      >
        <Notifications position="top-right" zIndex={1000} />
        <ModalsProvider>{children}</ModalsProvider>
      </MantineProvider>
    </ReduxProvider>
  );
}
