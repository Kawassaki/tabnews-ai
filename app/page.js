import { connection } from "next/server";
import { readFile } from "node:fs/promises";
import Opcoes from "./opcoes";

export default async function Page() {
  await connection();
  const r = JSON.parse(await readFile("resposta.json", "utf8").catch(() => "null"));

  return (
    <main>
      <h1>🎬 Lo, você quer ir no cinema ver Godzilla no fim de semana? 🦖</h1>
      {r ? (
        <>
          <p>Resposta: <b>{r.resposta}</b> {r.resposta === "Sim" ? "❤️" : "😢"}</p>
          <small>respondido em {r.quando}</small>
        </>
      ) : (
        <Opcoes />
      )}
    </main>
  );
}
