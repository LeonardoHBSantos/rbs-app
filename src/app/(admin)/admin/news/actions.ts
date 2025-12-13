"use server";

import { createClient } from "@/lib/supabase/server";
import { toSnakeCase } from "@/utils/caseConverter";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// Helper para extrair o caminho do arquivo (igual ao de Sorteios)
function getPathFromUrl(url: string) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.split("/public/news_images/")[1];
  } catch {
    return null;
  }
}

/*
 * ========================================
 * AÇÕES DAS CATEGORIAS
 * ========================================
 */

const CategorySchema = z.object({
  id: z.string().optional(),
  label: z.string().min(2, "Nome é obrigatório"),
  color: z.string().min(4, "Cor é obrigatória"),
});

export async function upsertCategory(formData: FormData) {
  const supabase = await createClient();
  const validatedFields = CategorySchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { id, ...categoryData } = validatedFields.data;
  const dbData = toSnakeCase(categoryData) as Record<string, string>;

  if (id) {
    // ATUALIZAR
    await supabase.from("categories").update(dbData).eq("id", id);
  } else {
    // CRIAR
    await supabase.from("categories").insert(dbData);
  }

  revalidatePath("/admin/news");
  return { success: true };
}

export async function deleteCategory(id: number) {
  const supabase = await createClient();

  await supabase
    .from("news")
    .update({ category_id: null })
    .eq("category_id", id);

  await supabase.from("categories").delete().eq("id", id);
  revalidatePath("/admin/news");
  return { success: true };
}


/*
 * ========================================
 * AÇÕES DAS NOTÍCIAS
 * ========================================
 */

const NewsSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(5, "Título é obrigatório"),
  excerpt: z.string().min(10, "Resumo é obrigatório"),
  authorNameFallback: z.string().min(3, "Autor é obrigatório"),
  categoryId: z.coerce.number().min(1, "Categoria é obrigatória"),
  content: z.string().optional(),
  imageUrl: z.string().optional(), // Virá do upload
});

export async function upsertNewsArticle(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autorizado" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin" && profile?.role !== "editor") {
    return { error: "Acesso negado." };
  }

  const validatedFields = NewsSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { id, ...newsData } = validatedFields.data;
  const file = formData.get("image") as File | null;
  let imageUrl = newsData.imageUrl;

  // 1. Upload de Imagem (se nova imagem for enviada)
  if (file && file.size > 0) {
    const fileName = `${user.id}-${Date.now()}-${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("news_images")
      .upload(fileName, file, { upsert: true });

    if (uploadError) {
      return { error: `Erro no upload: ${uploadError.message}` };
    }

    const { data: publicUrlData } = supabase.storage
      .from("news_images")
      .getPublicUrl(uploadData.path);

    imageUrl = publicUrlData.publicUrl;

    // Deletar imagem antiga se estiver editando
    if (newsData.imageUrl) {
      const oldPath = getPathFromUrl(newsData.imageUrl);
      if (oldPath) {
        await supabase.storage.from("news_images").remove([oldPath]);
      }
    }
  }

  // 2. Preparar dados para o DB
  const dbData = toSnakeCase({ ...newsData, imageUrl }) as Record<string, string | number | null>;

  // 3. Upsert no DB
  if (id) {
    // ATUALIZAR
    const { error } = await supabase.from("news_articles").update(dbData).eq("id", id);
    if (error) return { error: error.message };
  } else {
    // CRIAR
    const { error } = await supabase.from("news_articles").insert({
      ...dbData,
      author_id: user.id
    });
    if (error) return { error: error.message };
  }

  revalidatePath("/admin/news");
  redirect("/admin/news");
}


export async function deleteNewsArticle(id: number, imageUrl: string | null) {
  const supabase = await createClient();

  // 1. Deletar do DB
  const { error: dbError } = await supabase
    .from("news_articles")
    .delete()
    .eq("id", id);

  if (dbError) {
    return { error: `Erro ao deletar: ${dbError.message}` };
  }

  // 2. Deletar Imagem do Storage
  if (imageUrl) {
    const path = getPathFromUrl(imageUrl);
    if (path) {
      await supabase.storage.from("news_images").remove([path]);
    }
  }

  revalidatePath("/admin/news");
  return { success: true };
}