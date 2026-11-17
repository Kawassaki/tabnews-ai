"use client";

import { responder } from "./actions";

export default function Opcoes() {
  return (
    <form action={responder}>
      {["Sim", "Não"].map((v) => (
        <label key={v}>
          <input type="checkbox" name="r" value={v} onChange={(e) => e.target.form.requestSubmit()} /> {v}
        </label>
      ))}
    </form>
  );
}
