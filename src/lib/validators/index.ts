import { z } from "zod";

export const ProgramSchema = z.object({
    id: z.number().optional(),
    programName: z.string().min(1, "Nome do programa é obrigatório"),
    hostName: z.string().min(1, "Nome do apresentador é obrigatório"),
    startTime: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Formato de hora inválido (HH:mm)"),
    endTime: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Formato de hora inválido (HH:mm)"),
    imageUrl: z.string().nullable().optional(),
    description: z.string().optional(),
    isLive: z.boolean().optional(),
});

export const NewsSchema = z.object({
    id: z.number().optional(),
    title: z.string().min(1, "Título é obrigatório"),
    content: z.string().min(1, "Conteúdo é obrigatório"),
    imageUrl: z.string().nullable().optional(),
    categoryId: z.number().min(1, "Categoria é obrigatória"),
    publishedAt: z.string().optional(),
});

export const UserSchema = z.object({
    id: z.string().optional(),
    email: z.email("Email inválido"),
    name: z.string().min(1, "Nome é obrigatório"),
    role: z.enum(["admin", "user", "editor"]).default("user"),
});

export const LoginSchema = z.object({
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

export const RegisterSchema = z.object({
    fullName: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
    cpf: z.string().min(11, "CPF inválido"),
    phone: z.string().min(10, "Telefone inválido"),
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string().min(6, "A senha deve ter pelo menos 6 caracteres").optional(),
}).refine((data) => {
    if (data.confirmPassword) {
        return data.password === data.confirmPassword;
    }
    return true;
}, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
});

export type ProgramFormData = z.infer<typeof ProgramSchema>;
export type NewsFormData = z.infer<typeof NewsSchema>;
export type UserFormData = z.infer<typeof UserSchema>;
export type LoginFormData = z.infer<typeof LoginSchema>;
export type RegisterFormData = z.infer<typeof RegisterSchema>;

export function zodResolver(schema: z.ZodSchema<any>) {
    return (values: any) => {
        const result = schema.safeParse(values);
        if (result.success) return {};

        const errors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
            const path = issue.path.join(".");
            errors[path] = issue.message;
        });
        return errors;
    };
}
