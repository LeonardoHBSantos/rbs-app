import { Program } from "@/types/app";

/**
 * Encontra o programa atual e o próximo programa
 */
export function findCurrentAndNextPrograms(schedule: Program[]): {
    current: Program | null;
    next: Program | null;
} {
    const now = new Date();
    const currentTime = now.toTimeString().split(" ")[0];

    const current =
        schedule.find((p) => {
            const { startTime, endTime } = p;
            // Programa que cruza meia-noite
            if (startTime > endTime) {
                return currentTime >= startTime || currentTime <= endTime;
            }
            return currentTime >= startTime && currentTime <= endTime;
        }) || null;

    const next = schedule.find((p) => p.startTime > currentTime) || null;

    return { current, next };
}

/**
 * Calcula o progresso do programa atual (0-100%)
 */
export function calculateProgramProgress(program: Program): number {
    const now = new Date();
    const currentTime = now.toTimeString().split(" ")[0];
    const [startH, startM] = program.startTime.split(":").map(Number);
    const [endH, endM] = program.endTime.split(":").map(Number);
    const [nowH, nowM] = currentTime.split(":").map(Number);

    const startMinutes = startH * 60 + startM;
    let endMinutes = endH * 60 + endM;
    const nowMinutes = nowH * 60 + nowM;

    // Programa cruza meia-noite
    if (endMinutes < startMinutes) {
        endMinutes += 24 * 60;
    }

    const totalDuration = endMinutes - startMinutes;
    const elapsed = nowMinutes - startMinutes;

    return Math.max(0, Math.min(100, (elapsed / totalDuration) * 100));
}
