export interface Ingredient {
  id: string;
  quantity: string;
  unit: string;
  name: string;
}
export interface Instruction {
  id: string;
  step: number;
  text: string;
}
export interface RecipeCard {
  id: string;
  title: string;
  description: string;
  sourceImageUrl?: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  prepTime?: string;
  cookTime?: string;
  servings?: string;
  notes?: string;
}