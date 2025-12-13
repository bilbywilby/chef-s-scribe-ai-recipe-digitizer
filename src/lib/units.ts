const unitAliases: { [key: string]: string } = {
  // Volume
  'teaspoon': 'tsp', 'teaspoons': 'tsp', 't': 'tsp', 'ts': 'tsp',
  'tablespoon': 'tbsp', 'tablespoons': 'tbsp', 'T': 'tbsp', 'tbs': 'tbsp', 'tb': 'tbsp',
  'fluid ounce': 'fl oz', 'fluid ounces': 'fl oz', 'fl. oz.': 'fl oz',
  'cup': 'cup', 'cups': 'cup', 'c': 'cup',
  'pint': 'pt', 'pints': 'pt',
  'quart': 'qt', 'quarts': 'qt',
  'gallon': 'gal', 'gallons': 'gal',
  'milliliter': 'ml', 'milliliters': 'ml',
  'liter': 'l', 'liters': 'l',
  // Weight
  'pound': 'lb', 'pounds': 'lb', '#': 'lb',
  'ounce': 'oz', 'ounces': 'oz',
  'gram': 'g', 'grams': 'g',
  'kilogram': 'kg', 'kilograms': 'kg',
  // Other
  'piece': 'piece', 'pieces': 'piece',
  'slice': 'slice', 'slices': 'slice',
  'clove': 'clove', 'cloves': 'clove',
  'pinch': 'pinch',
  'dash': 'dash',
  'can': 'can', 'cans': 'can',
  'package': 'pkg', 'packages': 'pkg',
  'stick': 'stick', 'sticks': 'stick',
};
const commonUnits = [
  'tsp', 'tbsp', 'fl oz', 'cup', 'pt', 'qt', 'gal', 'ml', 'l',
  'lb', 'oz', 'g', 'kg',
  'piece', 'slice', 'clove', 'pinch', 'dash', 'can', 'pkg', 'stick'
];
export const getCommonUnits = () => [...commonUnits];
export function normalizeUnit(unit: string): string {
  const lowerUnit = unit.toLowerCase().trim().replace(/[.]/g, '');
  return unitAliases[lowerUnit] || lowerUnit;
}
const fractionMap: { [key: string]: number } = {
  '½': 0.5, '⅓': 0.333, '⅔': 0.667, '¼': 0.25, '¾': 0.75,
  '⅕': 0.2, '⅖': 0.4, '⅗': 0.6, '⅘': 0.8, '⅙': 0.167,
  '⅚': 0.833, '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875,
};
export function parseQuantity(qtyStr: string): string {
  let total = 0;
  const cleanedStr = qtyStr.trim().replace(/[\u00BC-\u00BE\u2150-\u215E]/g, char => ` ${fractionMap[char] || ''} `);
  const parts = cleanedStr.split(/\s+/).filter(Boolean);
  parts.forEach(part => {
    if (part.includes('/')) {
      const [num, den] = part.split('/').map(Number);
      if (den) total += num / den;
    } else {
      const num = parseFloat(part);
      if (!isNaN(num)) {
        total += num;
      }
    }
  });
  if (total > 0) {
    // Basic logic to convert back to fraction-like string for display
    if (total % 1 === 0) return total.toString();
    if (Math.abs(total * 8 - Math.round(total * 8)) < 0.01) { // eighths
        const whole = Math.floor(total);
        const frac = Math.round((total % 1) * 8);
        if (frac === 0) return whole.toString();
        return `${whole > 0 ? whole + ' ' : ''}${frac}/8`.replace('4/8', '1/2').replace('2/8', '1/4').replace('6/8', '3/4');
    }
     if (Math.abs(total * 4 - Math.round(total * 4)) < 0.01) { // quarters
        const whole = Math.floor(total);
        const frac = Math.round((total % 1) * 4);
        if (frac === 0) return whole.toString();
        return `${whole > 0 ? whole + ' ' : ''}${frac}/4`.replace('2/4', '1/2');
    }
    return total.toFixed(2).replace('.00', '');
  }
  return qtyStr; // Fallback to original if parsing fails
}