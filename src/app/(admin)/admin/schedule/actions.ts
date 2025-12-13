"use server";

import { createClient } from "@/lib/supabase/server";
import { toSnakeCase } from "@/utils/caseConverter";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// Helper para extrair o caminho do arquivo
function getPathFromUrl(url: string) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.split("/public/schedule_images/")[1];
  } catch (e) {
    return null;
  }
}

// Zod Schema para validação
const ScheduleSchema = z.object({
  id: z.string().optional(),
  programName: z.string().min(3, "Nome do programa é obrigatório"),
  hostName: z.string().optional(),
  dayOfWeek: z.coerce.number().min(0).max(6, "Dia da semana inválido"),
  // Valida o formato HH:MM
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato HH:MM inválido"),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato HH:MM inválido"),
  imageUrl: z.string().optional(),
});

/**
 * Ação "Upsert" (Create/Update) para a Programação
 */
export async function upsertScheduleProgram(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autorizado" };

  const validatedFields = ScheduleSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { id, ...programData } = validatedFields.data;
  const file = formData.get("image") as File | null;
  let imageUrl = programData.imageUrl;

  // 1. Lógica de Upload de Imagem
  if (file && file.size > 0) {
    const fileName = `${user.id}-${Date.now()}-${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("schedule_images")
      .upload(fileName, file, { upsert: true });

    if (uploadError) {
      return { error: `Erro no upload: ${uploadError.message}` };
    }

    const { data: publicUrlData } = supabase.storage
      .from("schedule_images")
      .getPublicUrl(uploadData.path);
    
    imageUrl = publicUrlData.publicUrl;

    if (programData.imageUrl) {
      const oldPath = getPathFromUrl(programData.imageUrl);
      if (oldPath) {
        await supabase.storage.from("schedule_images").remove([oldPath]);
      }
    }
  }

  // 2. Preparar dados para o DB (convertendo para snake_case)
  // O tipo 'time' do Supabase/PostgreSQL aceita 'HH:MM'
  const dbData = toSnakeCase({ ...programData, imageUrl });

  // 3. Lógica de Upsert no DB
  if (id) {
    const { error } = await supabase.from("program_schedule").update(dbData).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("program_schedule").insert(dbData);
    if (error) return { error: error.message };
  }

  // 4. Revalidar e Redirecionar
  revalidatePath("/admin/schedule");
  redirect("/admin/schedule");
}

/**
 * Ação para Deletar um Programa da Grade
 */
export async function deleteScheduleProgram(id: number, imageUrl: string | null) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autorizado" };

  const { error: dbError } = await supabase
    .from("program_schedule")
    .delete()
    .eq("id", id);
  if (dbError) return { error: `Erro ao deletar: ${dbError.message}` };

  if (imageUrl) {
    const path = getPathFromUrl(imageUrl);
    if (path) {
      await supabase.storage.from("schedule_images").remove([path]);
    }
  }

  revalidatePath("/admin/schedule");
  return { success: true };
}