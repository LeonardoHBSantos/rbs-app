"use server";

import { createClient } from "@/lib/supabase/server";
import { toSnakeCase } from "@/utils/caseConverter";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "Credenciais inválidas." };
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const profileData = {
    fullName: formData.get("fullName") as string,
    cpf: formData.get("cpf") as string,
    phone: formData.get("phone") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { data: authData, error: authError } = await supabase.auth.signUp(profileData);

  if (authError) {
    return { error: "Não foi possível criar o usuário. Tente novamente." };
  }
  if (!authData.user) {
    return { error: "Usuário não criado. Tente novamente." };
  }

  const { error: profileError } = await supabase.from("profiles").insert(
    toSnakeCase({
      id: authData.user.id,
      fullName: profileData.fullName,
      cpf: profileData.cpf,
      phone: profileData.phone,
      role: "user",
    })
  );

  if (profileError) {
    await supabase.auth.admin.deleteUser(authData.user.id);
    console.log(profileError);
    if (profileError.code === "23505") {
      return { error: "Este CPF já está cadastrado." };
    }
    return { error: "Não foi possível criar o perfil." };
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function logout() {
  const supabase = await createClient();

  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
