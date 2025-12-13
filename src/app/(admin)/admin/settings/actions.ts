"use server";

import { createClient } from "@/lib/supabase/server";
import { toSnakeCase } from "@/utils/caseConverter";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// Zod Schema para validação (todos os campos são strings opcionais)
const SettingsSchema = z.object({
  radioStreamUrl: z.string().url("Deve ser um URL válido").or(z.literal("")),
  missionStatement: z.string().optional(),
  contactAddress: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email("Email inválido").or(z.literal("")),
  socialInstagram: z.string().url("Deve ser um URL válido").or(z.literal("")),
  socialFacebook: z.string().url("Deve ser um URL válido").or(z.literal("")),
  socialTwitter: z.string().url("Deve ser um URL válido").or(z.literal("")),
  // Campos de estatísticas (do database.sql)
  statYears: z.string().optional(),
  statAwards: z.string().optional(),
  statOnAir: z.string().optional(),
});

/**
 * Ação para ATUALIZAR as configurações do app
 */
export async function updateSettings(formData: FormData) {
  const supabase = await createClient();

  // 1. Verificação de autenticação (a RLS cuidará da permissão)
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autorizado" };

  const validatedFields = SettingsSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  // 2. Preparar dados para o DB
  const dbData = toSnakeCase(validatedFields.data);

  // 3. Atualizar a linha onde id = 1
  const { error } = await supabase
    .from("app_settings")
    .update(dbData)
    .eq("id", 1); // Atualiza sempre a linha 1

  if (error) {
    return { error: `Erro ao atualizar: ${error.message}` };
  }

  // 4. Revalidar o layout da rádio (que busca esses dados)
  revalidatePath("/(radio)", "layout");
  revalidatePath("/admin/settings");
  
  return { success: "Configurações salvas com sucesso!" };
}