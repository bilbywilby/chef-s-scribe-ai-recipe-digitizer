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
    const escapeHtml = (unsafe: string | undefined): string => {
        if (!unsafe) return '';
        return unsafe
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    };
    const ingredientsHtml = recipe.ingredients.map(ing => `
        <li class="flex gap-2">
            <span class="font-semibold">${escapeHtml(ing.quantity)} ${escapeHtml(ing.unit)}</span>
            <span>${escapeHtml(ing.name)}</span>
        </li>
    `).join('');
    const instructionsHtml = recipe.instructions.map(inst => `
        <li class="flex items-start gap-3">
            <span class="flex-shrink-0 h-6 w-6 bg-stone-800 text-white font-bold text-sm rounded-full flex items-center justify-center mt-1">${inst.step}</span>
            <p class="leading-relaxed">${escapeHtml(inst.text)}</p>
        </li>
    `).join('');
    const metaHtml = `
        <div class="flex justify-around items-center my-6 text-stone-700 border-y py-4 print:justify-start print:gap-8">
            ${recipe.prepTime ? `<div class="flex items-center gap-2"><div><p class="text-xs font-bold uppercase">Prep</p><p>${escapeHtml(recipe.prepTime)}</p></div></div>` : ''}
            ${recipe.cookTime ? `<div class="flex items-center gap-2"><div><p class="text-xs font-bold uppercase">Cook</p><p>${escapeHtml(recipe.cookTime)}</p></div></div>` : ''}
            ${recipe.servings ? `<div class="flex items-center gap-2"><div><p class="text-xs font-bold uppercase">Servings</p><p>${escapeHtml(recipe.servings)}</p></div></div>` : ''}
        </div>
    `;
    const notesHtml = recipe.notes ? `
        <hr class="my-8 border-stone-200" />
        <div>
            <h3 class="font-serif text-2xl font-bold mb-4 text-stone-800">Notes</h3>
            <p class="text-stone-600 italic leading-relaxed">${escapeHtml(recipe.notes)}</p>
        </div>
    ` : '';
    const printContent = `
      <html>
        <head>
          <title>${escapeHtml(recipe.title)}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700;900&display=swap');
            body { font-family: 'Inter', sans-serif; }
            .font-serif { font-family: 'Merriweather', serif; }
            @media print {
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          <div class="bg-stone-50 p-4 sm:p-8 font-sans print:bg-white print:p-0">
            <div class="max-w-2xl mx-auto bg-white print:shadow-none print:border-none print:max-w-none">
              <div class="text-center p-4 sm:p-8">
                <h1 class="font-serif text-3xl sm:text-4xl font-bold text-stone-800">${escapeHtml(recipe.title)}</h1>
                <p class="text-stone-600 pt-2">${escapeHtml(recipe.description)}</p>
              </div>
              <div class="px-4 sm:px-8 pb-8">
                ${metaHtml}
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 print:grid-cols-3">
                  <div class="md:col-span-1 print:col-span-1">
                    <h3 class="font-serif text-2xl font-bold mb-4 text-stone-800">Ingredients</h3>
                    <ul class="space-y-2 text-stone-600">
                      ${ingredientsHtml}
                    </ul>
                  </div>
                  <div class="md:col-span-2 print:col-span-2">
                    <h3 class="font-serif text-2xl font-bold mb-4 text-stone-800">Instructions</h3>
                    <ol class="space-y-4 text-stone-700">
                      ${instructionsHtml}
                    </ol>
                  </div>
                </div>
                ${notesHtml}
              </div>
            </div>
          </div>
        </body>
      </html>
    `;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };
  const handleShare = async () => {
    if (!recipe) return;
    const shareData = {
      title: recipe.title,
      text: `Check out this recipe for ${recipe.title}!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        throw new Error("Web Share API not supported");
      }
    } catch (err) {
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