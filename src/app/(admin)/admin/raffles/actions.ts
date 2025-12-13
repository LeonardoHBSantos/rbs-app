"use server";

import { createClient } from "@/lib/supabase/server";
import { toSnakeCase } from "@/utils/caseConverter";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

function getPathFromUrl(url: string) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.split("/public/raffles/")[1];
  } catch (e) {
    return null;
  }
}

const RaffleSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3, "Título é obrigatório"),
  description: z.string().optional(),
  status: z.enum(["active", "finished"]),
  endDate: z.coerce.date().optional().nullable(),
  winnerNameFallback: z.string().optional(),
  imageUrl: z.string().optional(), // Virá do upload
});

export async function upsertRaffle(formData: FormData) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Não autorizado" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin" && profile?.role !== "editor") {
     return { error: "Acesso negado." };
  }

  const validatedFields = RaffleSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { id, ...raffleData } = validatedFields.data;
  const file = formData.get("image") as File | null;

  let imageUrl = raffleData.imageUrl;

  if (file && file.size > 0) {
    const fileName = `${user.id}-${Date.now()}-${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("raffles")
      .upload(fileName, file, {
        upsert: true,
      });

    if (uploadError) {
      return { error: `Erro no upload: ${uploadError.message}` };
    }

    const { data: publicUrlData } = supabase.storage
      .from("raffles")
      .getPublicUrl(uploadData.path);
    
    imageUrl = publicUrlData.publicUrl;

    if (raffleData.imageUrl) {
      const oldPath = getPathFromUrl(raffleData.imageUrl);
      if (oldPath) {
        await supabase.storage.from("raffles").remove([oldPath]);
      }
    }
  }

  const dbData = toSnakeCase({ ...raffleData, imageUrl });

  if (id) {
    const { error: dbError } = await supabase
      .from("raffles")
      .update(dbData)
      .eq("id", id);
    if (dbError) {
      return { error: `Erro ao atualizar: ${dbError.message}` };
    }
  } else {
    const { error: dbError } = await supabase.from("raffles").insert(dbData);
    if (dbError) {
      return { error: `Erro ao criar: ${dbError.message}` };
    }
  }

  revalidatePath("/admin/raffles");
  redirect("/admin/raffles");
}


export async function deleteRaffle(id: number, imageUrl: string | null) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Não autorizado" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin" && profile?.role !== "editor") {
     return { error: "Acesso negado." };
  }

  const { error: dbError } = await supabase
    .from("raffles")
    .delete()
    .eq("id", id);

  if (dbError) {
    return { error: `Erro ao deletar: ${dbError.message}` };
  }

  if (imageUrl) {
    const path = getPathFromUrl(imageUrl);
    if (path) {
      await supabase.storage.from("raffles").remove([path]);
    }
  }

  revalidatePath("/admin/raffles");
  return { success: true };
}