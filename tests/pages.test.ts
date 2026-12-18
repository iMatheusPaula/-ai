import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra a página em construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("Em construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    await response.body?.cancel();

    expect(response.status).toBe(404);
  });
});
