import React from 'react';
import { RecipeCard } from '@/types/recipe';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Trash2, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
interface DashboardRecipeCardProps {
  recipe: RecipeCard;
  onLoad: (recipe: RecipeCard) => void;
  onDelete: (recipeId: string) => void;
}
export function DashboardRecipeCard({ recipe, onLoad, onDelete }: DashboardRecipeCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden">
            <img
              src={recipe.sourceImageUrl || 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2670&auto=format&fit=crop'}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <CardTitle className="font-serif text-xl line-clamp-2">{recipe.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4 pt-0">
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-4 w-4 mr-2" />
            <span>{recipe.prepTime || 'N/A'} Prep</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 flex justify-between">
          <Button variant="outline" size="sm" onClick={() => onLoad(recipe)}>
            <BookOpen className="h-4 w-4 mr-2" /> Load
          </Button>
          <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => onDelete(recipe.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}