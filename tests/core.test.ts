import { test } from "node:test";
import assert from "node:assert/strict";
import { checkRecipe, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo card: 4 to 8 servings, 65 min total", () => {
  const r = checkRecipe(demoInput());
  assert.equal(r.total_min, 65);
  assert.equal(r.active_min, 41);
  assert.equal(r.scale_factor, 2);
  assert.equal(r.ingredients_per_step, 1.5);
  assert.equal(r.clarity_score, 100);
  assert.equal(r.reading_min, 1.2);
  assert.deepEqual(r.warnings, ["rest_included"]);
});

test("crowded, long, big-scale warnings", () => {
  const r = checkRecipe({ servings: 2, scale_to: 12, prep_min: 40, cook_min: 180,
    rest_min: 30, ingredients: 20, steps: 3, difficulty: "hard" });
  assert.ok(r.warnings.includes("crowded_steps"));
  assert.ok(r.warnings.includes("few_steps"));
  assert.ok(r.warnings.includes("long_recipe"));
  assert.ok(r.warnings.includes("scale_big"));
  assert.ok(r.clarity_score < 60);
});

test("scale down factor", () => {
  const r = checkRecipe({ ...demoInput(), servings: 8, scale_to: 2 });
  assert.equal(r.scale_factor, 0.25);
  assert.ok(r.warnings.includes("scale_big"));
});

test("validation", () => {
  assert.throws(() => checkRecipe({ ...demoInput(), difficulty: "pro" }));
  assert.throws(() => checkRecipe({ ...demoInput(), servings: 0 }));
  assert.throws(() => checkRecipe({ ...demoInput(), steps: 0 }));
  assert.throws(() => checkRecipe({ ...demoInput(), ingredients: 2.5 }));
  assert.throws(() => checkRecipe({ ...demoInput(), cook_min: -1 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
