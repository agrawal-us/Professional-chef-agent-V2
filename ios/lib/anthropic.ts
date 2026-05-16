const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8000";

export interface AnalyzeIngredientsResponse {
  recipes: import("../types").Recipe[];
  suggestions: string[];
}

export interface ChefMessageRequest {
  session_id: string;
  message: string;
  context?: object;
}

export interface ChefMessageResponse {
  reply: string;
  suggested_actions?: string[];
}

async function post<T>(path: string, body: object, token?: string): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`API error ${res.status}: ${error}`);
  }

  return res.json() as Promise<T>;
}

export const chefApi = {
  analyzeIngredients: (
    ingredients: import("../types").Ingredient[],
    token: string
  ) =>
    post<AnalyzeIngredientsResponse>(
      "/api/v1/ingredients/analyze",
      { ingredients },
      token
    ),

  sendChefMessage: (req: ChefMessageRequest, token: string) =>
    post<ChefMessageResponse>("/api/v1/chef/message", req, token),

  generateRecipe: (
    ingredients: import("../types").Ingredient[],
    preferences: object,
    token: string
  ) =>
    post<{ recipe: import("../types").Recipe }>(
      "/api/v1/recipes/generate",
      { ingredients, preferences },
      token
    ),
};
