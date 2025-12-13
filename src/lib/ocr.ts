import { createWorker } from 'tesseract.js';
import { v4 as uuidv4 } from 'uuid';
import { RecipeCard, Ingredient, Instruction } from '@/types/recipe';
import { normalizeUnit, parseQuantity } from '@/lib/units';
// This regex is a simplified approach. It tries to capture quantities, units, and the ingredient name.
const ingredientPattern = /([\d\s./½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞-]+)\s*([a-zA-Z\s.()]*?)\s+(.+)/;
const instructionPattern = /^\s*(\d+)\.\s*(.*)/;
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
          unit: normalizeUnit(match[2].trim()),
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
        instructions[instructions.length - 1].text += ` ${trimmedLine}`;
      }
    }
  });
  // Fallback if sections weren't explicitly detected
  if (ingredients.length === 0 && instructions.length === 0) {
     lines.slice(1).forEach(line => {
        const trimmedLine = line.trim();
        const instMatch = trimmedLine.match(instructionPattern);
        const ingMatch = trimmedLine.match(ingredientPattern);
        if(instMatch) {
            instructions.push({ id: uuidv4(), step: parseInt(instMatch[1], 10), text: instMatch[2].trim() });
        } else if (ingMatch) {
            ingredients.push({ id: uuidv4(), quantity: parseQuantity(ingMatch[1]), unit: normalizeUnit(ingMatch[2].trim()), name: ingMatch[3].trim() });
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