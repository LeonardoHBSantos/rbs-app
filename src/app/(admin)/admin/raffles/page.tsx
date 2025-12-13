import { createClient } from "@/lib/supabase/server";
import { toCamelCase } from "@/utils/caseConverter";
import { Raffle } from "@/types/app";
import { RaffleList } from "@/components/features/(admin)/raffles/RaffleList";

export default async function RafflesAdminPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("raffles")
    .select("*")
    .order("created_at", { ascending: false });

  const raffles: Raffle[] = data ? toCamelCase(data) : [];

  return <RaffleList raffles={raffles} />;
}
