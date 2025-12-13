import React, { useState, useMemo } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSavedRecipesStore } from '@/store/saved-recipes-store';
import { useRecipeStore } from '@/store/recipe-store';
import { DashboardRecipeCard } from '@/components/recipe/DashboardRecipeCard';
import { Input } from '@/components/ui/input';
import { Search, PlusCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button';
import { RecipeCard as RecipeCardType } from '@/types/recipe';
export function DashboardPage() {
  const recipes = useSavedRecipesStore((s) => s.recipes);
  const deleteRecipeAction = useSavedRecipesStore((s) => s.deleteRecipe);
  const loadRecipeToStudio = useRecipeStore((s) => s.loadRecipe);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredRecipes = useMemo(() => {
    if (!searchTerm) return recipes;
    return recipes.filter(recipe =>
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [recipes, searchTerm]);
  const handleLoadRecipe = (recipe: RecipeCardType) => {
    loadRecipeToStudio(recipe);
    navigate('/studio');
  };
  const handleDeleteRecipe = (recipeId: string) => {
    const recipeToDelete = recipes.find(r => r.id === recipeId);
    deleteRecipeAction(recipeId);
    toast.success(`"${recipeToDelete?.title}" has been deleted.`);
  };
  return (
    <AppLayout container>
      <Toaster richColors />
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="text-4xl font-serif font-bold">My Recipe Dashboard</h1>
            <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search recipes..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
        <AnimatePresence>
          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRecipes.map(recipe => (
                <DashboardRecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onLoad={handleLoadRecipe}
                  onDelete={(recipeId) => {
                    // This is a pattern to use AlertDialog with a dynamic trigger
                    // We find the button and click it programmatically.
                    document.getElementById(`delete-trigger-${recipeId}`)?.click();
                  }}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="text-center py-16">
                <CardHeader>
                  <CardTitle>Your Cookbook is Empty</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    {searchTerm ? `No recipes found for "${searchTerm}".` : "You haven't saved any recipes yet."}
                  </p>
                  <Button asChild>
                    <Link to="/studio"><PlusCircle className="mr-2 h-4 w-4" /> Digitize Your First Recipe</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Hidden AlertDialogs for confirmation */}
      {recipes.map(recipe => (
        <AlertDialog key={`alert-${recipe.id}`}>
          <AlertDialogTrigger asChild>
            <button id={`delete-trigger-${recipe.id}`} className="hidden"></button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the recipe for "{recipe.title}".
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => handleDeleteRecipe(recipe.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </AppLayout>
  );
}