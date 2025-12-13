import { format, formatDistanceToNow, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

/**
 * Formata uma data para o formato brasileiro
 */
export function formatDate(date: Date | string, pattern: string = "dd/MM/yyyy"): string {
    const dateObj = typeof date === "string" ? parseISO(date) : date;
    return format(dateObj, pattern, { locale: ptBR });
}

/**
 * Converte string para Date
 */
export function parseDate(dateString: string): Date {
    return parseISO(dateString);
}

/**
 * Retorna tempo relativo (ex: "há 2 horas")
 */
export function getRelativeTime(date: Date | string): string {
    const dateObj = typeof date === "string" ? parseISO(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true, locale: ptBR });
}
