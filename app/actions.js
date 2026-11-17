"use server";

import { readFile, writeFile } from "node:fs/promises";
import { revalidatePath } from "next/cache";

const FILE = "resposta.json";

export async function responder(formData) {
  const resposta = formData.get("r");
  if (!["Sim", "Não"].includes(resposta) || (await readFile(FILE).catch(() => null))) return;
  const quando = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
  await writeFile(FILE, JSON.stringify({ resposta, quando }));
  revalidatePath("/");
}
