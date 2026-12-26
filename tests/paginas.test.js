import { describe, expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

describe("Páginas", () => {
  test("a home retorna 200 e mostra que está em construção", async () => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();

    expect(res.status).toBe(200);
    // Confere o título da página, e não o <title> da aba, que também tem o texto
    expect(html).toMatch(/<h1[^>]*>[^<]*Em construção[^<]*<\/h1>/);
  });

  test("um endereço que não existe retorna 404", async () => {
    const res = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(res.status).toBe(404);
  });
});

// ERROS PROPOSITAIS para validar o CI (serão removidos antes do merge)
const variavelNaoUsada = 42;

describe("Erros propositais", () => {
  test("usa um mock", async () => {
    const fetchFalso = vi.fn();
    vi.stubGlobal("fetch", fetchFalso);
    vi.unstubAllGlobals();

    const res = await fetch(`${baseUrl}/`);
    expect(res.status).toBe(200);
  });

  test("tem um expect que nunca é executado", async () => {
    const respostas = [];

    respostas.forEach((res) => {
      expect(res.status).toBe(200);
    });
  });
});
