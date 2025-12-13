import React from 'react';
import { useRecipeStore } from '@/store/recipe-store';
import { Skeleton } from '@/components/ui/skeleton';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';
import { TransformWrapper, TransformComponent, useControls } from 'react-zoom-pan-pinch';
import { ImageUploader } from './ImageUploader';
const Controls = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="absolute bottom-4 right-4 flex gap-2 bg-background/50 backdrop-blur-sm p-1 rounded-lg">
      <Button variant="outline" size="icon" onClick={() => zoomIn()}><ZoomIn className="h-4 w-4" /></Button>
      <Button variant="outline" size="icon" onClick={() => zoomOut()}><ZoomOut className="h-4 w-4" /></Button>
      <Button variant="outline" size="icon" onClick={() => resetTransform()}><RotateCcw className="h-4 w-4" /></Button>
    </div>
  );
};
export function ImageCanvas() {
  const sourceImageUrl = useRecipeStore((s) => s.recipe?.sourceImageUrl);
  const isLoading = useRecipeStore((s) => s.isLoading);
  if (isLoading && !sourceImageUrl) {
    return (
      <div className="w-full h-full bg-stone-100 dark:bg-stone-900/50 flex items-center justify-center p-4 overflow-hidden">
        <ImageUploader />
      </div>
    );
  }
  if (!sourceImageUrl) {
    return (
      <div className="w-full h-full bg-stone-100 dark:bg-stone-900/50 flex items-center justify-center p-4 overflow-hidden">
        <ImageUploader />
      </div>
    );
  }
  return (
    <div className="relative w-full h-full bg-stone-100 dark:bg-stone-900/50 flex items-center justify-center overflow-hidden">
      <TransformWrapper>
        <TransformComponent
          wrapperStyle={{ width: '100%', height: '100%' }}
          contentStyle={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <img
            src={sourceImageUrl}
            alt="Recipe"
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          />
        </TransformComponent>
        <Controls />
      </TransformWrapper>
    </div>
  );
}