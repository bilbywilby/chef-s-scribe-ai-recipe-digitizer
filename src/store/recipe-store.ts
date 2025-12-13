import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { RecipeCard, Ingredient, Instruction } from '@/types/recipe';
import { mockRecipe } from '@/lib/mock-data';
import { v4 as uuidv4 } from 'uuid';
import { recognizeAndParse } from '@/lib/ocr';
import { useSavedRecipesStore } from './saved-recipes-store';
import { toast } from 'sonner';
type RecipeState = {
  recipe: RecipeCard | null;
  isLoading: boolean;
  ocrProgress: number;
};
type RecipeActions = {
  loadRecipe: (recipe: RecipeCard) => void;
  loadMockRecipe: () => void;
  parseImage: (imageUrl: string) => Promise<void>;
  saveToPantry: () => void;
  updateTitle: (title: string) => void;
  updateDescription: (description: string) => void;
  updateIngredient: (index: number, ingredient: Partial<Ingredient>) => void;
  addIngredient: () => void;
  removeIngredient: (index: number) => void;
  updateInstruction: (index: number, instruction: Partial<Instruction>) => void;
  addInstruction: () => void;
  removeInstruction: (index: number) => void;
  updateMeta: (field: 'prepTime' | 'cookTime' | 'servings' | 'notes', value: string) => void;
  reset: () => void;
};
export const useRecipeStore = create<RecipeState & RecipeActions>()(
  immer((set, get) => ({
    recipe: null,
    isLoading: false,
    ocrProgress: 0,
    loadRecipe: (recipe) => {
      set({ recipe, isLoading: false, ocrProgress: 0 });
    },
    loadMockRecipe: () => {
      set({ recipe: mockRecipe, isLoading: false, ocrProgress: 0 });
    },
    parseImage: async (imageUrl) => {
      set({ isLoading: true, ocrProgress: 0, recipe: null });
      try {
        const parsedData = await recognizeAndParse(imageUrl, (progress) => {
          set({ ocrProgress: progress });
        });
        const newRecipe: RecipeCard = {
          id: uuidv4(),
          title: parsedData.title || 'Untitled Recipe',
          description: parsedData.description || '',
          sourceImageUrl: imageUrl,
          ingredients: parsedData.ingredients || [],
          instructions: parsedData.instructions || [],
          prepTime: '',
          cookTime: '',
          servings: '',
          notes: '',
        };
        set({ recipe: newRecipe, isLoading: false, ocrProgress: 100 });
        toast.success("Recipe parsed successfully!");
      } catch (error) {
        console.error(error);
        toast.error("Failed to parse recipe from image.");
        set({ isLoading: false, recipe: null });
      }
    },
    saveToPantry: () => {
        const currentRecipe = get().recipe;
        if (currentRecipe) {
            useSavedRecipesStore.getState().saveRecipe(currentRecipe);
            toast.success(`Recipe "${currentRecipe.title}" saved!`);
        } else {
            toast.error("No active recipe to save.");
        }
    },
    updateTitle: (title) => {
      set((state) => {
        if (state.recipe) state.recipe.title = title;
      });
    },
    updateDescription: (description) => {
      set((state) => {
        if (state.recipe) state.recipe.description = description;
      });
    },
    updateIngredient: (index, ingredientUpdate) => {
      set((state) => {
        if (state.recipe?.ingredients[index]) {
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
        if (state.recipe?.instructions[index]) {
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
    },
    reset: () => {
        set({ recipe: null, isLoading: false, ocrProgress: 0 });
    }
  }))
);