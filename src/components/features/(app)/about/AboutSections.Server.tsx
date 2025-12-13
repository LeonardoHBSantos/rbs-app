import { TeamList } from "./TeamList";
import { ContactInfo } from "./ContactInfo";
import { createStaticClient } from "@/lib/supabase/static";
import { toCamelCase } from "@/utils/caseConverter";
import { DbAppSettings } from "@/types/database";
import { About } from "./About";

export async function AboutSection() {
  const supabase = await createStaticClient();
  const { data } = await supabase
    .from("app_settings")
    .select("*")
    .eq("id", 1)
    .single();

  return <About radioInfo={toCamelCase(data as DbAppSettings)} />;
}

export async function TeamSection() {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from("team_members")
    .select("id, name, role, image_url, slug")
    .order("display_order");

  return <TeamList team={toCamelCase(data)} />;
}

export async function ContactSection() {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from("app_settings")
    .select(
      "contact_address, contact_phone, contact_email, social_instagram, social_facebook, social_twitter"
    )
    .eq("id", 1)
    .single();

  return <ContactInfo radioInfo={toCamelCase(data)} />;
}
