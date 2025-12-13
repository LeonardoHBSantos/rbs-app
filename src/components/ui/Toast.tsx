"use client";

import { notifications } from "@mantine/notifications";
import { Check, X, Info, AlertTriangle } from "lucide-react";

type ToastType = "success" | "error" | "info" | "warning";

interface ToastOptions {
  title?: string;
  message: string;
  type?: ToastType;
  autoClose?: number | false;
}

const iconMap = {
  success: <Check size={18} />,
  error: <X size={18} />,
  info: <Info size={18} />,
  warning: <AlertTriangle size={18} />,
};

const colorMap = {
  success: "green",
  error: "red",
  info: "blue",
  warning: "yellow",
};

export function showToast({
  title,
  message,
  type = "info",
  autoClose = 4000,
}: ToastOptions) {
  notifications.show({
    title,
    message,
    color: colorMap[type],
    icon: iconMap[type],
    autoClose,
    withCloseButton: true,
    position: "top-right",
  });
}

export const toast = {
  success: (message: string, title?: string) =>
    showToast({ message, title, type: "success" }),
  error: (message: string, title?: string) =>
    showToast({ message, title, type: "error" }),
  info: (message: string, title?: string) =>
    showToast({ message, title, type: "info" }),
  warning: (message: string, title?: string) =>
    showToast({ message, title, type: "warning" }),
};
