import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useRecipeStore } from '@/store/recipe-store';
import { Skeleton } from '@/components/ui/skeleton';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';
export function ImageCanvas() {
  const sourceImageUrl = useRecipeStore((s) => s.recipe?.sourceImageUrl);
  const isLoading = useRecipeStore((s) => s.isLoading);
  // In a real implementation, these would be wired to react-zoom-pan-pinch
  // For this phase, they are decorative.
  const handleZoomIn = () => console.log('Zoom In');
  const handleZoomOut = () => console.log('Zoom Out');
  const handleReset = () => console.log('Reset');
  if (isLoading) {
    return (
      <div className="w-full h-full p-4">
        <Skeleton className="w-full h-full rounded-lg" />
      </div>
    );
  }
  return (
    <div className="relative w-full h-full bg-stone-100 dark:bg-stone-900/50 flex items-center justify-center p-4 overflow-hidden">
      {sourceImageUrl ? (
        <img
          src={sourceImageUrl}
          alt="Recipe"
          className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
        />
      ) : (
        <Card className="w-2/3 text-center">
          <CardContent className="p-8">
            <p className="text-muted-foreground">No image uploaded</p>
          </CardContent>
        </Card>
      )}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <Button variant="outline" size="icon" onClick={handleZoomIn}><ZoomIn className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" onClick={handleZoomOut}><ZoomOut className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" onClick={handleReset}><RotateCcw className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}