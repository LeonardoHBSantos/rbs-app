"use client";

import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { setPlaying, togglePlay, setVolume } from "@/lib/redux/slyce/playerSlice";
import { useEffect, useRef } from "react";

/**
 * Hook customizado para gerenciar o player de rádio
 * Encapsula lógica de controle do audio element
 */
export function usePlayer(streamUrl: string | null) {
    const dispatch = useAppDispatch();
    const { isPlaying, volume } = useAppSelector((state) => state.player);
    const audioRef = useRef<HTMLAudioElement>(null);

    // Sincronizar play/pause
    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch((e) => console.error("Audio play failed:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying]);

    // Sincronizar volume
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    const handleAudioPause = () => {
        if (isPlaying) {
            dispatch(setPlaying(false));
        }
    };

    const handleAudioError = (e: React.SyntheticEvent<HTMLAudioElement, Event>) => {
        console.error("Erro ao carregar stream de rádio:", e);
        dispatch(setPlaying(false));
    };

    return {
        audioRef,
        isPlaying,
        volume,
        togglePlay: () => dispatch(togglePlay()),
        setVolume: (vol: number) => dispatch(setVolume(vol)),
        handleAudioPause,
        handleAudioError,
    };
}
