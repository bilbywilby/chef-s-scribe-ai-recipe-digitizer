import React, { useEffect } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageCanvas } from "@/components/recipe/ImageCanvas";
import { RecipeEditor } from "@/components/recipe/RecipeEditor";
import { useIsMobile } from '@/hooks/use-mobile';
import { useRecipeStore } from '@/store/recipe-store';
import { Button } from '@/components/ui/button';
import { Eye, Save, Download, PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { RecipePreviewCard } from '@/components/recipe/RecipePreviewCard';
import { AppLayout } from '@/components/layout/AppLayout';
import { Toaster } from '@/components/ui/sonner';
import { Link } from 'react-router-dom';
export function StudioPage() {
  const isMobile = useIsMobile();
  const recipe = useRecipeStore((s) => s.recipe);
  const saveToPantry = useRecipeStore((s) => s.saveToPantry);
  const resetRecipe = useRecipeStore((s) => s.reset);
  const handleExportJson = () => {
    if (!recipe) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(recipe, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = `${recipe.title.toLowerCase().replace(/\s/g, '_')}.json`;
    link.click();
  };
  const HeaderActions = () => (
    <div className="flex items-center gap-2">
      <Button variant="outline" onClick={resetRecipe}><PlusCircle className="mr-2 h-4 w-4" /> New Recipe</Button>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" disabled={!recipe}><Eye className="mr-2 h-4 w-4" /> Preview</Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Recipe Card Preview</DialogTitle>
          </DialogHeader>
          <div className="max-h-[80vh] overflow-y-auto">
            <RecipePreviewCard />
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={handleExportJson}><Download className="mr-2 h-4 w-4" /> Export JSON</Button>
            <DialogClose asChild><Button>Close</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Button onClick={saveToPantry} disabled={!recipe}><Save className="mr-2 h-4 w-4" /> Save to Dashboard</Button>
    </div>
  );
  const StudioContent = () => {
    if (isMobile) {
      return (
        <Tabs defaultValue="editor" className="w-full h-full flex flex-col">
          <div className="p-4 border-b flex justify-between items-center flex-wrap gap-2">
            <TabsList>
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="image">Image</TabsTrigger>
            </TabsList>
            <HeaderActions />
          </div>
          <TabsContent value="editor" className="flex-1 overflow-auto">
            <RecipeEditor />
          </TabsContent>
          <TabsContent value="image" className="flex-1 overflow-auto">
            <ImageCanvas />
          </TabsContent>
        </Tabs>
      );
    }
    return (
      <ResizablePanelGroup direction="horizontal" className="w-full h-full">
        <ResizablePanel defaultSize={50} minSize={30}>
          <ImageCanvas />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50} minSize={40}>
          <div className="h-full flex flex-col">
            <div className="p-4 border-b flex justify-end">
              <HeaderActions />
            </div>
            <div className="flex-1 overflow-hidden">
              <RecipeEditor />
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  };
  return (
    <AppLayout>
      <Toaster richColors />
      <div className="h-screen w-full flex flex-col">
        <StudioContent />
      </div>
    </AppLayout>
  );
}