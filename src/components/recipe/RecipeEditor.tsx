import React from 'react';
import { useRecipeStore } from '@/store/recipe-store';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCommonUnits, normalizeUnit } from '@/lib/units';
export function RecipeEditor() {
  const recipe = useRecipeStore((s) => s.recipe);
  const isLoading = useRecipeStore((s) => s.isLoading);
  const {
    updateTitle,
    updateDescription,
    updateIngredient,
    addIngredient,
    removeIngredient,
    updateInstruction,
    addInstruction,
    removeInstruction,
    updateMeta,
  } = useRecipeStore.getState();
  const commonUnits = getCommonUnits();
  if (isLoading) {
    return (
      <ScrollArea className="h-full">
        <div className="p-6 space-y-6">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </ScrollArea>
    );
  }
  if (!recipe) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">No recipe loaded. Start by uploading an image.</p>
      </div>
    );
  }
  return (
    <ScrollArea className="h-full bg-background">
      <div className="p-6 space-y-6">
        <h1 className="font-serif text-3xl font-bold">Recipe Editor</h1>
        <Input
          value={recipe.title}
          onChange={(e) => updateTitle(e.target.value)}
          placeholder="Recipe Title"
          className="text-2xl font-serif h-auto p-2 border-0 border-b-2 rounded-none focus-visible:ring-0 focus:border-brand-950"
        />
        <Textarea
          value={recipe.description}
          onChange={(e) => updateDescription(e.target.value)}
          placeholder="A short, enticing description of your recipe..."
          className="min-h-[100px]"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input placeholder="Prep Time" value={recipe.prepTime} onChange={e => updateMeta('prepTime', e.target.value)} />
            <Input placeholder="Cook Time" value={recipe.cookTime} onChange={e => updateMeta('cookTime', e.target.value)} />
            <Input placeholder="Servings" value={recipe.servings} onChange={e => updateMeta('servings', e.target.value)} />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Ingredients</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recipe.ingredients.map((ing, index) => (
              <div key={ing.id} className="flex items-center gap-2">
                <Input
                  value={ing.quantity}
                  onChange={(e) => updateIngredient(index, { quantity: e.target.value })}
                  placeholder="1"
                  className="w-20"
                />
                <Select
                  value={ing.unit}
                  onValueChange={(value) => updateIngredient(index, { unit: normalizeUnit(value) })}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonUnits.map(unit => (
                      <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  value={ing.name}
                  onChange={(e) => updateIngredient(index, { name: e.target.value })}
                  placeholder="Flour"
                  className="flex-1"
                />
                <Button variant="ghost" size="icon" onClick={() => removeIngredient(index)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
            <Button variant="outline" onClick={addIngredient} className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Ingredient
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recipe.instructions.map((inst, index) => (
              <div key={inst.id} className="flex items-start gap-2">
                <span className="font-bold text-lg pt-2">{inst.step}.</span>
                <Textarea
                  value={inst.text}
                  onChange={(e) => updateInstruction(index, { text: e.target.value })}
                  placeholder="Mix the ingredients..."
                  className="flex-1"
                />
                <Button variant="ghost" size="icon" onClick={() => removeInstruction(index)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
            <Button variant="outline" onClick={addInstruction} className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Step
            </Button>
          </CardContent>
        </Card>
        <Card>
            <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
            <CardContent>
                <Textarea placeholder="Any extra tips or variations..." value={recipe.notes} onChange={e => updateMeta('notes', e.target.value)} />
            </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}