import React, { useEffect, useState } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageCanvas } from "@/components/recipe/ImageCanvas";
import { RecipeEditor } from "@/components/recipe/RecipeEditor";
import { useIsMobile } from '@/hooks/use-mobile';
import { useRecipeStore } from '@/store/recipe-store';
import { Button } from '@/components/ui/button';
import { Eye, Save } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { RecipePreviewCard } from '@/components/recipe/RecipePreviewCard';
import { AppLayout } from '@/components/layout/AppLayout';
export function StudioPage() {
  const isMobile = useIsMobile();
  const loadMockRecipe = useRecipeStore((s) => s.loadMockRecipe);
  useEffect(() => {
    loadMockRecipe();
  }, [loadMockRecipe]);
  const HeaderActions = () => (
    <div className="flex items-center gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline"><Eye className="mr-2 h-4 w-4" /> Preview</Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Recipe Card Preview</DialogTitle>
          </DialogHeader>
          <div className="max-h-[80vh] overflow-y-auto">
            <RecipePreviewCard />
          </div>
        </DialogContent>
      </Dialog>
      <Button><Save className="mr-2 h-4 w-4" /> Save to Dashboard</Button>
    </div>
  );
  const StudioContent = () => {
    if (isMobile) {
      return (
        <Tabs defaultValue="editor" className="w-full h-full flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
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
        <ResizablePanel defaultSize={50}>
          <ImageCanvas />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>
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
      <div className="h-screen w-full flex flex-col">
        <StudioContent />
      </div>
    </AppLayout>
  );
}