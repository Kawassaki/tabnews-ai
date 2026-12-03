import { Suspense, useId } from "react";
import Confete from "./confete";

async function totalDeConteudos() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      {
        next: { revalidate: 60 },
        // Evita que uma API lenta trave a geração/revalidação da página
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    const total = Number(res.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function Total() {
  const id = useId();
  const total = await totalDeConteudos();

  return (
    <p id={id} className="total">
      {total !== null ? (
        <>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </>
      ) : (
        "Não foi possível obter o total de conteúdos publicados no TabNews."
      )}
    </p>
  );
}

function TotalCarregando() {
  return (
    <p className='total' aria-busy="true">
      <strong>…</strong> conteúdos publicados no TabNews
    </p>
  );
}

export default function Page() {
  return (
    <main>
      <Confete />
      <h1>🚧 Em construção 🚧</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdo
        com valor concreto.
      </p>
      <Suspense fallback={<TotalCarregando />}>
        <Total />
      </Suspense>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o site oficial do TabNews →
      </a>
    </main>
  );
}
