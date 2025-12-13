import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { RecipeCard, Ingredient, Instruction } from '@/types/recipe';
import { mockRecipe } from '@/lib/mock-data';
import { v4 as uuidv4 } from 'uuid';
type RecipeState = {
  recipe: RecipeCard | null;
  isLoading: boolean;
};
type RecipeActions = {
  loadMockRecipe: () => void;
  updateTitle: (title: string) => void;
  updateDescription: (description: string) => void;
  updateIngredient: (index: number, ingredient: Partial<Ingredient>) => void;
  addIngredient: () => void;
  removeIngredient: (index: number) => void;
  updateInstruction: (index: number, instruction: Partial<Instruction>) => void;
  addInstruction: () => void;
  removeInstruction: (index: number) => void;
  updateMeta: (field: 'prepTime' | 'cookTime' | 'servings' | 'notes', value: string) => void;
};
export const useRecipeStore = create<RecipeState & RecipeActions>()(
  immer((set) => ({
    recipe: null,
    isLoading: false,
    loadMockRecipe: () => {
      set((state) => {
        state.isLoading = true;
      });
      // Simulate async loading
      setTimeout(() => {
        set((state) => {
          state.recipe = mockRecipe;
          state.isLoading = false;
        });
      }, 500);
    },
    updateTitle: (title) => {
      set((state) => {
        if (state.recipe) {
          state.recipe.title = title;
        }
      });
    },
    updateDescription: (description) => {
      set((state) => {
        if (state.recipe) {
          state.recipe.description = description;
        }
      });
    },
    updateIngredient: (index, ingredientUpdate) => {
      set((state) => {
        if (state.recipe && state.recipe.ingredients[index]) {
          Object.assign(state.recipe.ingredients[index], ingredientUpdate);
        }
      });
    },
    addIngredient: () => {
      set((state) => {
        if (state.recipe) {
          state.recipe.ingredients.push({ id: uuidv4(), quantity: '', unit: '', name: '' });
        }
      });
    },
    removeIngredient: (index) => {
      set((state) => {
        if (state.recipe) {
          state.recipe.ingredients.splice(index, 1);
        }
      });
    },
    updateInstruction: (index, instructionUpdate) => {
      set((state) => {
        if (state.recipe && state.recipe.instructions[index]) {
          Object.assign(state.recipe.instructions[index], instructionUpdate);
        }
      });
    },
    addInstruction: () => {
      set((state) => {
        if (state.recipe) {
          const nextStep = state.recipe.instructions.length > 0
            ? Math.max(...state.recipe.instructions.map(i => i.step)) + 1
            : 1;
          state.recipe.instructions.push({ id: uuidv4(), step: nextStep, text: '' });
        }
      });
    },
    removeInstruction: (index) => {
      set((state) => {
        if (state.recipe) {
          state.recipe.instructions.splice(index, 1);
        }
      });
    },
    updateMeta: (field, value) => {
      set((state) => {
        if (state.recipe) {
          state.recipe[field] = value;
        }
      });
    }
  }))
);