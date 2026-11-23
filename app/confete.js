"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carregado sob demanda e só no cliente: fica fora do bundle inicial da página
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  // Quando a animação acaba, desmonta o canvas e remove o listener de resize
  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
