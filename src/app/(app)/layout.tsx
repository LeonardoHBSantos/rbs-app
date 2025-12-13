import React from "react";
import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { DbProgramSchedule } from "@/types/database";
import { createStaticClient } from "@/lib/supabase/static";
import { AppLayout } from "@/components/layout/AppLayout";

async function getUserProfile(supabase: any, user: any) {
  if (!user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url, role")
    .eq("id", user.id)
    .single();

  if (profile) {
    return toCamelCase(profile);
  }
}

import { unstable_cache } from "next/cache";

const getRadioData = unstable_cache(
  async () => {
    const supabase = createStaticClient();
    const dayOfWeek = new Date().getDay();

    const [settings, schedule] = await Promise.all([
      supabase
        .from("app_settings")
        .select("radio_stream_url")
        .eq("id", 1)
        .single(),
      supabase
        .from("program_schedule")
        .select("program_name, host_name, image_url, start_time, end_time")
        .eq("day_of_week", dayOfWeek)
        .order("start_time", { ascending: true }),
    ]);

    const fullDaySchedule =
      schedule.data?.map((item: any) => toCamelCase(item)) || [];

    return {
      streamUrl: settings.data?.radio_stream_url || null,
      fullDaySchedule: fullDaySchedule as any[],
    };
  },
  ["radio-data"],
  { revalidate: 60, tags: ["radio-schedule"] }
);

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabaseDynamic = await createClient();

  const {
    data: { user },
  } = await supabaseDynamic.auth.getUser();

  const [userProfile, radioData] = await Promise.all([
    getUserProfile(supabaseDynamic, user),
    getRadioData(),
  ]);

  return (
    <AppLayout
      userProfile={toCamelCase(userProfile)}
      streamUrl={radioData.streamUrl}
      fullDaySchedule={radioData.fullDaySchedule}
    >
      {children}
    </AppLayout>
  );
}
