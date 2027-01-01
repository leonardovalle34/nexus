"use client";

import { useState } from "react";
import { WA_URL } from "@/lib/site";

export default function DiagnosticoForm() {
  const [link, setLink] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const desafio = field("desafio");
    const text = [
      `Olá! Sou ${field("nome")}, da empresa ${field("empresa")}, e quero pedir um diagnóstico gratuito.`,
      desafio && `O que mais toma tempo hoje: ${desafio}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    const url = `${WA_URL}?text=${encodeURIComponent(text)}`;
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>
        Seu nome
        <input name="nome" autoComplete="name" required />
      </label>
      <label>
        Empresa
        <input name="empresa" autoComplete="organization" required />
      </label>
      <label>
        O que mais toma tempo hoje? (opcional)
        <textarea name="desafio" rows={3} />
      </label>
      <button type="submit" className="button">
        Pedir um diagnóstico gratuito
      </button>
      <p className="form-note" role="status">
        {link ? (
          <>
            Sua mensagem está pronta no WhatsApp, falta só enviar.{" "}
            <a href={link} target="_blank" rel="noopener noreferrer">
              Abrir de novo
            </a>
          </>
        ) : (
          "O WhatsApp abre com a mensagem pronta para você enviar."
        )}
      </p>
    </form>
  );
}
