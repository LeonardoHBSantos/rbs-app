"use client";

import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" aria-label="Voltar para a Home">
      <Image
        src="/assets/logo.png"
        height={32}
        width={120} // Estimativa, ajuste conforme necessário
        alt="Logo Rádio Bom Sucesso"
        style={{ width: "auto", height: 32 }}
      />
    </Link>
  );
}
