export interface User {
  id: string;
  email: string;
  dietary_flags: string[];
  skill_level: "beginner" | "intermediate" | "advanced" | "professional";
  cuisine_preferences: string[];
  created_at: string;
}

export interface Ingredient {
  name: string;
  quantity?: string;
  unit?: string;
  fresh?: boolean;
}

export interface RecipeStep {
  step: number;
  instruction: string;
  duration_seconds?: number;
  tip?: string;
  image_url?: string;
}

export interface Recipe {
  id: string;
  title: string;
  cuisine: string;
  difficulty: "easy" | "medium" | "hard";
  cook_time: number;
  steps: RecipeStep[];
  ingredients: Ingredient[];
  avg_rating: number;
  rating_count: number;
  is_active: boolean;
  created_at: string;
}

export interface Session {
  id: string;
  user_id: string;
  ingredients: Ingredient[];
  recipe_id: string | null;
  status: "pending" | "cooking" | "completed" | "abandoned";
  created_at: string;
}

export interface Feedback {
  id: string;
  session_id: string;
  recipe_id: string;
  user_id: string;
  rating: number;
  notes: string;
  photo_url: string | null;
  created_at: string;
}
