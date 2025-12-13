import React from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageCanvas } from "@/components/recipe/ImageCanvas";
import { RecipeEditor } from "@/components/recipe/RecipeEditor";
import { useIsMobile } from '@/hooks/use-mobile';
import { useRecipeStore } from '@/store/recipe-store';
import { Button } from '@/components/ui/button';
import { Eye, Save, Download, PlusCircle, Printer, Share2 } from 'lucide-react';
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
import { toast } from 'sonner';
import ReactDOMServer from 'react-dom/server';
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
  const handlePrint = () => {
    if (!recipe) return;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const cardHtml = ReactDOMServer.renderToString(<RecipePreviewCard />);
      printWindow.document.write(`
        <html>
          <head>
            <title>${recipe.title}</title>
            <link rel="stylesheet" href="/src/index.css">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700;900&display=swap');
              body { font-family: 'Inter', sans-serif; }
              .font-serif { font-family: 'Merriweather', serif; }
              @media print {
                body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                .no-print { display: none; }
              }
            </style>
          </head>
          <body onload="window.print(); window.close();">
            ${cardHtml}
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };
  const handleShare = async () => {
    if (!recipe) return;
    const shareData = {
      title: recipe.title,
      text: `Check out this recipe for ${recipe.title}!`,
      url: window.location.href, // Or a link to a public version of the recipe
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        throw new Error("Web Share API not supported");
      }
    } catch (err) {
      // Fallback to copying JSON to clipboard
      navigator.clipboard.writeText(JSON.stringify(recipe, null, 2));
      toast.success("Recipe JSON copied to clipboard!");
    }
  };
  const HeaderActions = () => (
    <div className="flex items-center gap-2 flex-wrap justify-end">
      <Button variant="outline" onClick={resetRecipe}><PlusCircle className="mr-2 h-4 w-4" /> New</Button>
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
          <DialogFooter className="flex-wrap gap-2">
            <Button variant="outline" onClick={handlePrint}><Printer className="mr-2 h-4 w-4" /> Print</Button>
            <Button variant="outline" onClick={handleShare}><Share2 className="mr-2 h-4 w-4" /> Share</Button>
            <Button variant="secondary" onClick={handleExportJson}><Download className="mr-2 h-4 w-4" /> Export JSON</Button>
            <DialogClose asChild><Button>Close</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Button onClick={saveToPantry} disabled={!recipe}><Save className="mr-2 h-4 w-4" /> Save</Button>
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