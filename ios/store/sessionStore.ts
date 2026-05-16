import { create } from "zustand";
import type { Ingredient, Recipe, Session } from "../types";

interface SessionState {
  currentSession: Session | null;
  ingredients: Ingredient[];
  selectedRecipe: Recipe | null;
  cookStep: number;

  setCurrentSession: (session: Session | null) => void;
  setIngredients: (ingredients: Ingredient[]) => void;
  addIngredient: (ingredient: Ingredient) => void;
  removeIngredient: (name: string) => void;
  setRecipe: (recipe: Recipe | null) => void;
  setCookStep: (step: number) => void;
  nextStep: () => void;
  reset: () => void;
}

const initialState = {
  currentSession: null,
  ingredients: [],
  selectedRecipe: null,
  cookStep: 0,
};

export const useSessionStore = create<SessionState>((set, get) => ({
  ...initialState,

  setCurrentSession: (session) => set({ currentSession: session }),

  setIngredients: (ingredients) => set({ ingredients }),

  addIngredient: (ingredient) =>
    set((state) => ({
      ingredients: [...state.ingredients, ingredient],
    })),

  removeIngredient: (name) =>
    set((state) => ({
      ingredients: state.ingredients.filter((i) => i.name !== name),
    })),

  setRecipe: (recipe) => set({ selectedRecipe: recipe, cookStep: 0 }),

  setCookStep: (step) => set({ cookStep: step }),

  nextStep: () => {
    const { cookStep, selectedRecipe } = get();
    const total = selectedRecipe?.steps.length ?? 0;
    if (cookStep < total - 1) set({ cookStep: cookStep + 1 });
  },

  reset: () => set(initialState),
}));
