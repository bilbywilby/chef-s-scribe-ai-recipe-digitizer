import { createWorker } from 'tesseract.js';
import { v4 as uuidv4 } from 'uuid';
import { RecipeCard, Ingredient, Instruction } from '@/types/recipe';
// Simple regex patterns for parsing
// This is a basic implementation and can be significantly improved.
const ingredientPattern = /([\d\s./½⅓⅔¼¾⅕��⅗⅘⅙⅚⅛⅜⅝⅞]+)\s*([a-zA-Z\s.]*)\s+(.+)/;
const instructionPattern = /^\s*(\d+)\.\s*(.*)/;
const fractionMap: { [key: string]: number } = {
  '��': 0.5, '⅓': 0.333, '⅔': 0.667, '¼': 0.25, '¾': 0.75,
  '⅕': 0.2, '⅖': 0.4, '⅗': 0.6, '⅘': 0.8, '⅙': 0.167,
  '⅚': 0.833, '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875,
};
function parseQuantity(qty: string): string {
  // This is a simplified normalization. A real implementation would be more robust.
  return qty.trim().replace(/[\u00BC-\u00BE\u2150-\u215E]/g, char => String(fractionMap[char] || char));
}
function parseText(text: string): Partial<RecipeCard> {
  const lines = text.split('\n').filter(line => line.trim() !== '');
  const ingredients: Ingredient[] = [];
  const instructions: Instruction[] = [];
  let isParsingIngredients = false;
  let isParsingInstructions = false;
  const title = lines[0] || "Untitled Recipe";
  lines.slice(1).forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine.toLowerCase().includes('ingredients')) {
      isParsingIngredients = true;
      isParsingInstructions = false;
      return;
    }
    if (trimmedLine.toLowerCase().includes('instructions') || trimmedLine.toLowerCase().includes('directions')) {
      isParsingIngredients = false;
      isParsingInstructions = true;
      return;
    }
    if (isParsingIngredients) {
      const match = trimmedLine.match(ingredientPattern);
      if (match) {
        ingredients.push({
          id: uuidv4(),
          quantity: parseQuantity(match[1]),
          unit: match[2].trim(),
          name: match[3].trim(),
        });
      }
    } else if (isParsingInstructions) {
      const match = trimmedLine.match(instructionPattern);
      if (match) {
        instructions.push({
          id: uuidv4(),
          step: parseInt(match[1], 10),
          text: match[2].trim(),
        });
      } else if (instructions.length > 0) {
        // Append to previous instruction if it's a continuation
        instructions[instructions.length - 1].text += ` ${trimmedLine}`;
      }
    }
  });
  // Fallback if sections weren't detected
  if (ingredients.length === 0 && instructions.length === 0) {
     lines.slice(1).forEach(line => {
        const match = line.trim().match(instructionPattern);
        if(match) {
            instructions.push({ id: uuidv4(), step: parseInt(match[1], 10), text: match[2].trim() });
        } else if (line.trim().match(ingredientPattern)) {
            const ingMatch = line.trim().match(ingredientPattern);
            if(ingMatch) {
                ingredients.push({ id: uuidv4(), quantity: parseQuantity(ingMatch[1]), unit: ingMatch[2].trim(), name: ingMatch[3].trim() });
            }
        }
     });
  }
  return {
    title,
    ingredients,
    instructions,
  };
}
export async function recognizeAndParse(
  imageUrl: string,
  progressCallback: (progress: number) => void
): Promise<Partial<RecipeCard>> {
  const worker = await createWorker('eng', 1, {
    logger: m => {
        if (m.status === 'recognizing text') {
            progressCallback(Math.round(m.progress * 100));
        }
    },
  });
  try {
    const { data: { text } } = await worker.recognize(imageUrl);
    const parsedData = parseText(text);
    return {
        ...parsedData,
        sourceImageUrl: imageUrl,
    };
  } catch (error) {
    console.error("OCR Error:", error);
    throw new Error("Failed to process image with OCR.");
  } finally {
    await worker.terminate();
  }
}