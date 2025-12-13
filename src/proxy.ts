// src/proxy.ts
import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

// 1. Renomeie a função de 'middleware' para 'proxy'
export async function proxy(request: NextRequest) {
  // A função updateSession (que está em lib/supabase/middleware.ts)
  // permanece a mesma, ela não precisa ser alterada.
  return await updateSession(request);
}

// 2. O 'config' permanece o mesmo
export const config = {
  matcher: [
    /*
     * Corresponde a todas as rotas de solicitação, exceto as seguintes:
     * - _next/static (arquivos estáticos)
     * - _next/image (otimização de imagem)
     * - favicon.ico (arquivo de favicon)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};