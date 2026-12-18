
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/recipe", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1985", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      { total_min: number };
    assert.equal(demo.total_min, 65);
    const res = await fetch("http://127.0.0.1:" + port + "/api/recipe", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ servings: 4, scale_to: 4, prep_min: 10, cook_min: 20,
        rest_min: 0, ingredients: 6, steps: 4, difficulty: "easy" }),
    });
    const body = await res.json() as { scale_factor: number; warnings: string[] };
    assert.equal(body.scale_factor, 1);
    assert.deepEqual(body.warnings, []);
  } finally {
    server.close();
  }
});
