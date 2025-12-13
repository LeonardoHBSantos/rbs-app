"use server";

import { createClient } from "@/lib/supabase/server";
import { toSnakeCase } from "@/utils/caseConverter";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// --- Funções Helper ---

// Gera um slug a partir do nome
function createSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/ /g, "-") // substitui espaços por hífens
    .replace(/[^\w-]+/g, ""); // remove caracteres não-alfanuméricos
}

// Extrai o caminho do arquivo do bucket de avatares
function getImagePathFromUrl(url: string) {
  try {
    return url.split("/public/team_avatars/")[1];
  } catch (e) {
    return null;
  }
}

// Extrai o caminho do arquivo do bucket de áudio
function getAudioPathFromUrl(url: string) {
  try {
    return url.split("/public/team_audio/")[1];
  } catch (e) {
    return null;
  }
}

// Schema de Validação
const TeamMemberSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, "Nome é obrigatório"),
  role: z.string().min(3, "Função é obrigatória"),
  birthDate: z.string().optional(),
  favoriteMusic: z.string().optional(),
  biography: z.string().optional(),
  programs: z.string().optional(), // Virá como "prog1,prog2,prog3"
  scheduleInfo: z.string().optional(),
  socialInstagram: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
  // URLs existentes para gerenciamento
  imageUrl: z.string().optional(),
  audioClipUrl: z.string().optional(),
  quote: z.string().optional(),
});

/**
 * Ação "Upsert" (Create/Update) para Membros da Equipe
 */
export async function upsertTeamMember(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autorizado" };

  const validatedFields = TeamMemberSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { id, ...memberData } = validatedFields.data;
  const imageFile = formData.get("image") as File | null;
  const audioFile = formData.get("audio") as File | null;

  let imageUrl = memberData.imageUrl;
  let audioClipUrl = memberData.audioClipUrl;

  // 1. Upload de Imagem (Avatar)
  if (imageFile && imageFile.size > 0) {
    const fileName = `${user.id}-${Date.now()}-${imageFile.name}`;
    const { data, error } = await supabase.storage
      .from("team_avatars")
      .upload(fileName, imageFile, { upsert: true });
    if (error) return { error: `Erro na imagem: ${error.message}` };
    
    imageUrl = supabase.storage
      .from("team_avatars")
      .getPublicUrl(data.path).data.publicUrl;

    if (memberData.imageUrl) {
      const oldPath = getImagePathFromUrl(memberData.imageUrl);
      if (oldPath) await supabase.storage.from("team_avatars").remove([oldPath]);
    }
  }

  // 2. Upload de Áudio (Clipe)
  if (audioFile && audioFile.size > 0) {
    const fileName = `${user.id}-${Date.now()}-${audioFile.name}`;
    const { data, error } = await supabase.storage
      .from("team_audio")
      .upload(fileName, audioFile, { upsert: true });
    if (error) return { error: `Erro no áudio: ${error.message}` };

    audioClipUrl = supabase.storage
      .from("team_audio")
      .getPublicUrl(data.path).data.publicUrl;

    if (memberData.audioClipUrl) {
      const oldPath = getAudioPathFromUrl(memberData.audioClipUrl);
      if (oldPath) await supabase.storage.from("team_audio").remove([oldPath]);
    }
  }

  // 3. Preparar dados para o DB
  const slug = createSlug(memberData.name);
  const programsArray = memberData.programs ? memberData.programs.split(',') : [];

  const dbData = toSnakeCase({
    ...memberData,
    imageUrl,
    audioClipUrl,
    programs: programsArray,
    slug,
  });

  // 4. Upsert no DB
  if (id) {
    const { error } = await supabase.from("team_members").update(dbData).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("team_members").insert(dbData);
    if (error) return { error: error.message };
  }

  revalidatePath("/admin/team");
  revalidatePath("/host/[slug]"); // Revalida a página pública
  redirect("/admin/team");
}

/**
 * Ação para Deletar Membro da Equipe
 */
export async function deleteTeamMember(id: number, imageUrl: string | null, audioClipUrl: string | null) {
  const supabase = await createClient();
  if (!supabase.auth.getUser()) return { error: "Não autorizado" };

  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) return { error: error.message };

  if (imageUrl) {
    const path = getImagePathFromUrl(imageUrl);
    if (path) await supabase.storage.from("team_avatars").remove([path]);
  }
  if (audioClipUrl) {
    const path = getAudioPathFromUrl(audioClipUrl);
    if (path) await supabase.storage.from("team_audio").remove([path]);
  }

  revalidatePath("/admin/team");
  revalidatePath("/host/[slug]");
  return { success: true };
}