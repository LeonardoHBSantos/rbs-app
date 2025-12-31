// import { Stack, Title, Text, SimpleGrid } from "@mantine/core"; // 1. Importar SimpleGrid
// // import { LiveScheduleCard } from "./LiveScheduleCard";
// import { createStaticClient } from "@/lib/supabase/static";
// import { ScheduledLive } from "@/types/app";
// import { toCamelCase } from "@/utils/caseConverter";
// import { DbLive } from "@/types/database";

// interface LiveListProps {
//   status: "upcoming" | "past";
//   title: string;
//   limit?: number;
// }

// export async function LiveListSection({
//   status,
//   title,
//   limit = 3,
// }: LiveListProps) {
//   const supabase = await createStaticClient();

//   const { data } = await supabase
//     .from("lives")
//     .select("id, title, host, image_url, youtube_url, status, scheduled_at")
//     .eq("status", status)
//     .order("scheduled_at", { ascending: status === "upcoming" })
//     .limit(limit);

//   const programs: ScheduledLive[] = Array.isArray(data) ? data.map((i) => toCamelCase(i)): [];

//   // Não renderiza nada se não houver programas (para não poluir a UI)
//   if (programs.length === 0) {
//     return null;
//   }

//   return (
//     <Stack gap="md" p={{ base: "md", sm: 0 }}>
//       <Title order={2}>{title}</Title>
//       <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="sm">
//         {programs.map((program) => (
//           <LiveScheduleCard key={program.id} program={program} />
//         ))}
//       </SimpleGrid>
//     </Stack>
//   );
// }
