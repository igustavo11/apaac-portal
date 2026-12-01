"use client";

import { useState } from "react";

type CopyPixProps = { value: string };

/** Copia a chave Pix. Se a área de transferência falhar, a chave segue visível. */
export function CopyPix({ value }: CopyPixProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-strong px-6 py-3 font-semibold text-on-primary-strong transition-colors duration-200 hover:opacity-90"
    >
      {copied ? "Chave copiada" : "Copiar chave Pix"}
      <span className="sr-only" aria-live="polite">
        {copied ? "Chave Pix copiada para a área de transferência" : ""}
      </span>
    </button>
  );
}
