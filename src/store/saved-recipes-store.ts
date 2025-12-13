import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { RecipeCard } from '@/types/recipe';
import { mockRecipe } from '@/lib/mock-data';
import { v4 as uuidv4 } from 'uuid';
// Create a second mock recipe for better dashboard demo
const mockRecipe2: RecipeCard = {
    ...mockRecipe,
    id: uuidv4(),
    title: "Chocolate Chip Cookies",
    description: "The best chewy chocolate chip cookies you'll ever make.",
    sourceImageUrl: "https://images.unsplash.com/photo-1595012590542-a4d35a152b7e?q=80&w=2574&auto=format&fit=crop",
};
type SavedRecipesState = {
  recipes: RecipeCard[];
};
type SavedRecipesActions = {
  saveRecipe: (recipe: RecipeCard) => void;
  deleteRecipe: (recipeId: string) => void;
  getRecipeById: (recipeId: string) => RecipeCard | undefined;
};
const useSavedRecipesStore = create<SavedRecipesState & SavedRecipesActions>()(
  persist(
    immer((set, get) => ({
      recipes: [],
      saveRecipe: (recipe) => {
        set((state) => {
          const existingIndex = state.recipes.findIndex((r) => r.id === recipe.id);
          if (existingIndex > -1) {
            state.recipes[existingIndex] = recipe;
          } else {
            state.recipes.push(recipe);
          }
        });
      },
      deleteRecipe: (recipeId) => {
        set((state) => {
          state.recipes = state.recipes.filter((r) => r.id !== recipeId);
        });
      },
      getRecipeById: (recipeId) => {
        return get().recipes.find(r => r.id === recipeId);
      }
    })),
    {
      name: 'chefs-scribe-saved-recipes',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state && state.recipes.length === 0) {
            // Seed with mock data if storage is empty on first load
            state.recipes.push(mockRecipe);
            state.recipes.push(mockRecipe2);
        }
      }
    }
  )
);
// Initialize the store and seed if necessary
const initialState = useSavedRecipesStore.getState();
if (initialState.recipes.length === 0) {
    useSavedRecipesStore.setState({ recipes: [mockRecipe, mockRecipe2] });
}
export { useSavedRecipesStore };