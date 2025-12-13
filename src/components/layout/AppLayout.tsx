"use client";

import {
  AppShell,
  Group,
  ActionIcon,
  Container,
  Stack,
  Box,
} from "@mantine/core";
import { usePathname } from "next/navigation";
import { Navigation } from "./Navigation";
import { MiniPlayer } from "./MiniPlayer";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import dynamic from "next/dynamic";

const PlayerExpanded = dynamic(
  () => import("../features/(app)/player/PlayerExpanded").then((mod) => mod.PlayerExpanded),
  { ssr: false }
);
import {
  collapsePlayer,
  expandPlayer,
  setPlaying,
  togglePlay,
  setVolume,
} from "@/lib/redux/slyce/playerSlice";

// Importe os componentes do Header que agora viverão aqui
import { Bell } from "lucide-react";
import { GuestMenu } from "@/components/auth/GuestMenu";
import { UserMenu } from "@/components/auth/UserMenu";
import { Logo } from "../core/Logo";
import { useEffect, useRef, useState } from "react";
import { Program, UserProfile } from "@/types/app";
import { findCurrentAndNextPrograms } from "@/lib/utils/schedule";

// Novos componentes Desktop
import {
  DesktopHeader,
  DesktopNavigation,
  DesktopPlayer,
  DesktopLayout,
} from "./desktop";

interface AppLayoutProps {
  children: React.ReactNode;
  userProfile: UserProfile | null;
  streamUrl: string | null;
  fullDaySchedule: Program[];
}

export function AppLayout({
  children,
  userProfile,
  streamUrl,
  fullDaySchedule,
}: AppLayoutProps) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isPlaying, isPlayerExpanded, volume } = useAppSelector(
    (state) => state.player
  );

  const currentPage =
    pathname === "/" ? "home" : pathname.substring(1).split("/")[0];

  const audioRef = useRef<HTMLAudioElement>(null);

  const [currentProgram, setCurrentProgram] = useState<Program | null>(null);
  const [nextProgram, setNextProgram] = useState<Program | null>(null);

  const program: Program = currentProgram || {
    id: 0,
    programName: "Rádio Bom Sucesso 95.5 FM",
    hostName: "A Voz do Vale",
    imageUrl: "/assets/logo.png",
    startTime: "00:00:00",
    endTime: "23:59:59",
  };

  const updatePrograms = () => {
    const { current, next } = findCurrentAndNextPrograms(fullDaySchedule);
    setCurrentProgram(current);
    setNextProgram(next);
  };

  useEffect(() => {
    updatePrograms();

    const intervalId = setInterval(updatePrograms, 60000);

    return () => clearInterval(intervalId);
  }, [fullDaySchedule, pathname]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current
          .play()
          .catch((e) => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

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

  return (
    <AppShell
      padding="0"
      header={{ height: { base: 70, sm: 108 } }}
      footer={{ height: { base: "auto", sm: 80 } }}
      layout="alt"
    >
      <AppShell.Header bg="primary" withBorder={false} p={0} zIndex={100}>
        {/* Desktop Header & Nav */}
        <Box visibleFrom="sm">
          <DesktopHeader userProfile={userProfile} />
          <DesktopNavigation />
        </Box>

        {/* Mobile Header */}
        <Box hiddenFrom="sm" h={70}>
          <Group
            px="md"
            h="100%"
            justify="space-between"
            wrap="nowrap"
            align="center"
          >
            <Logo />
            <Group justify="flex-end" wrap="nowrap">
              {userProfile && (
                <ActionIcon
                  variant="transparent"
                  color="white"
                  size="lg"
                  radius="xl"
                  aria-label="Notifications"
                >
                  <Bell size={24} />
                </ActionIcon>
              )}
              {userProfile ? (
                <UserMenu profile={userProfile} />
              ) : (
                <GuestMenu />
              )}
            </Group>
          </Group>
        </Box>
      </AppShell.Header>

      <AppShell.Main pt={{ base: 70, sm: 108 }} pb={{ base: 175, sm: 80 }}>
        {/* Desktop Layout */}
        <Box visibleFrom="sm">
          <DesktopLayout>{children}</DesktopLayout>
        </Box>

        {/* Mobile Layout */}
        <Box hiddenFrom="sm">
          <Container size="xl" p="md">
            {children}
          </Container>
        </Box>
      </AppShell.Main>

      <AppShell.Footer
        withBorder={false}
        zIndex={90}
        style={{ background: "transparent" }}
      >
        {/* Desktop Player */}
        <Box visibleFrom="sm">
          <DesktopPlayer
            program={program}
            isPlaying={isPlaying}
            onTogglePlay={() => dispatch(togglePlay())}
            onExpand={() => dispatch(expandPlayer())}
            volume={volume}
            onVolumeChange={(v) => dispatch(setVolume(v))}
          />
        </Box>

        {/* Mobile Player & Nav */}
        <Box hiddenFrom="sm">
          <MiniPlayer
            program={program}
            isPlaying={isPlaying}
            onTogglePlay={() => dispatch(togglePlay())}
            onExpand={() => dispatch(expandPlayer())}
          />
          <Navigation currentPage={currentPage} />
        </Box>
      </AppShell.Footer>

      <PlayerExpanded
        isOpen={isPlayerExpanded}
        onClose={() => dispatch(collapsePlayer())}
        isPlaying={isPlaying}
        onTogglePlay={() => dispatch(togglePlay())}
        currentProgram={program}
        nextProgram={nextProgram}
        fullDaySchedule={fullDaySchedule}
        initialVolume={volume}
      />

      {streamUrl && (
        <audio
          ref={audioRef}
          src={streamUrl}
          onPause={handleAudioPause}
          onPlay={() => {
            if (!isPlaying) dispatch(setPlaying(true));
          }}
          onError={(e) => {
            console.error("Erro ao carregar stream de rádio:", e);
            dispatch(setPlaying(false));
          }}
          onLoadStart={() => {
            console.log("Carregando stream...");
          }}
          onCanPlay={() => {
            console.log("Stream pronto para reprodução");
          }}
        />
      )}
    </AppShell>
  );
}

