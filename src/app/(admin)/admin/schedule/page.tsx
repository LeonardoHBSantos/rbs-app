import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { Program } from "@/types/app";
import { SchedulePageClient } from "@/components/features/(admin)/schedule/SchedulePage";

export const revalidate = 0; // Dinâmico

export default async function ScheduleAdminPage() {
  const supabase = await createClient();
  // Busca todos os programas de uma vez
  const { data } = await supabase
    .from("program_schedule")
    .select("*")
    .order("day_of_week", { ascending: true })
    .order("start_time", { ascending: true });

  const programs: Program[] = data ? toCamelCase(data) : [];

  return <SchedulePageClient programs={programs} />;
}
