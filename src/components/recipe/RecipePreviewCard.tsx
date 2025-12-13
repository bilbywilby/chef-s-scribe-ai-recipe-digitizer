import React from 'react';
import { useRecipeStore } from '@/store/recipe-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Clock, Soup, Users } from 'lucide-react';
import { RecipeCard as RecipeCardType } from '@/types/recipe';
interface RecipePreviewCardProps {
  recipeData?: RecipeCardType;
}
export function RecipePreviewCard({ recipeData }: RecipePreviewCardProps) {
  const recipeFromStore = useRecipeStore((s) => s.recipe);
  const recipe = recipeData || recipeFromStore;
  if (!recipe) {
    return null;
  }
  return (
    <div className="bg-stone-50 dark:bg-stone-900 p-4 sm:p-8 font-sans print:bg-white print:p-0">
      <Card className="max-w-2xl mx-auto shadow-lg bg-white dark:bg-stone-950 print:shadow-none print:border-none print:max-w-none">
        <CardHeader className="text-center">
          <CardTitle className="font-serif text-3xl sm:text-4xl font-bold text-stone-800 dark:text-stone-100 print:text-4xl">{recipe.title}</CardTitle>
          <CardDescription className="text-stone-600 dark:text-stone-400 pt-2 print:text-stone-700">{recipe.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-around items-center my-6 text-stone-700 dark:text-stone-300 border-y py-4 print:justify-start print:gap-8">
            {recipe.prepTime && <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-brand-950" /><div><p className="text-xs font-bold uppercase">Prep</p><p>{recipe.prepTime}</p></div></div>}
            {recipe.cookTime && <div className="flex items-center gap-2"><Soup className="h-5 w-5 text-brand-950" /><div><p className="text-xs font-bold uppercase">Cook</p><p>{recipe.cookTime}</p></div></div>}
            {recipe.servings && <div className="flex items-center gap-2"><Users className="h-5 w-5 text-brand-950" /><div><p className="text-xs font-bold uppercase">Servings</p><p>{recipe.servings}</p></div></div>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 print:grid-cols-3">
            <div className="md:col-span-1 print:col-span-1">
              <h3 className="font-serif text-2xl font-bold mb-4 text-stone-800 dark:text-stone-200">Ingredients</h3>
              <ul className="space-y-2 text-stone-600 dark:text-stone-400 print:text-stone-800">
                {recipe.ingredients.map((ing) => (
                  <li key={ing.id} className="flex gap-2">
                    <span className="font-semibold">{ing.quantity} {ing.unit}</span>
                    <span>{ing.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2 print:col-span-2">
              <h3 className="font-serif text-2xl font-bold mb-4 text-stone-800 dark:text-stone-200">Instructions</h3>
              <ol className="space-y-4 text-stone-700 dark:text-stone-300 print:text-stone-900">
                {recipe.instructions.map((inst) => (
                  <li key={inst.id} className="flex items-start gap-3">
                    <span className="flex-shrink-0 h-6 w-6 bg-brand-950 text-white font-bold text-sm rounded-full flex items-center justify-center mt-1 print:bg-stone-800">{inst.step}</span>
                    <p className="leading-relaxed">{inst.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {recipe.notes && (
            <>
              <Separator className="my-8" />
              <div>
                <h3 className="font-serif text-2xl font-bold mb-4 text-stone-800 dark:text-stone-200">Notes</h3>
                <p className="text-stone-600 dark:text-stone-400 italic leading-relaxed print:text-stone-700">{recipe.notes}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}