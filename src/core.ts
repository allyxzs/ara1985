// Recipe Writing Studio core: yield, timing, scaling and card clarity.
export interface RecipeInput {
  servings: number; scale_to: number; prep_min: number; cook_min: number;
  rest_min: number; ingredients: number; steps: number; difficulty: string;
}
export interface RecipeResult {
  difficulty: string; servings: number; scaled_servings: number;
  scale_factor: number; total_min: number; active_min: number;
  ingredients: number; steps: number; ingredients_per_step: number;
  clarity_score: number; reading_min: number; warnings: string[];
}

export function demoInput(): RecipeInput {
  return { servings: 4, scale_to: 8, prep_min: 20, cook_min: 35, rest_min: 10,
           ingredients: 9, steps: 6, difficulty: "medium" };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;
const round2 = (v: number): number => Math.round(v * 100) / 100;

export function checkRecipe(input: RecipeInput): RecipeResult {
  if (!["easy", "medium", "hard"].includes(input.difficulty))
    throw new Error("difficulty must be easy|medium|hard");
  if (!(input.servings > 0) || input.servings > 500) throw new Error("servings must be in (0, 500]");
  if (!(input.scale_to > 0) || input.scale_to > 500) throw new Error("scale_to must be in (0, 500]");
  for (const k of ["prep_min", "cook_min", "rest_min"] as const) {
    if (!(input[k] >= 0) || input[k] > 2880) throw new Error(k + " must be in [0, 2880]");
  }
  if (!Number.isInteger(input.ingredients) || input.ingredients < 1 || input.ingredients > 200)
    throw new Error("ingredients must be an integer in [1, 200]");
  if (!Number.isInteger(input.steps) || input.steps < 1 || input.steps > 100)
    throw new Error("steps must be an integer in [1, 100]");
  const total = input.prep_min + input.cook_min + input.rest_min;
  const factor = round2(input.scale_to / input.servings);
  const perStep = round1(input.ingredients / input.steps);
  let clarity = 100 - Math.max(0, perStep - 2) * 8;
  if (input.steps < 4) clarity -= 15;
  if (input.steps > 12) clarity -= 10;
  if (total > 180) clarity -= 10;
  if (input.difficulty === "hard") clarity -= 5;
  clarity = Math.max(5, Math.min(100, Math.round(clarity)));
  const warnings: string[] = [];
  if (perStep > 2.5) warnings.push("crowded_steps");
  if (input.steps < 4) warnings.push("few_steps");
  if (total > 180) warnings.push("long_recipe");
  if (factor > 3 || factor < 0.34) warnings.push("scale_big");
  if (input.rest_min > 0) warnings.push("rest_included");
  return {
    difficulty: input.difficulty, servings: input.servings,
    scaled_servings: input.scale_to, scale_factor: factor,
    total_min: total, active_min: round1(input.prep_min + input.cook_min * 0.6),
    ingredients: input.ingredients, steps: input.steps,
    ingredients_per_step: perStep, clarity_score: clarity,
    reading_min: round1((input.ingredients * 6 + input.steps * 28) / 180),
    warnings,
  };
}
