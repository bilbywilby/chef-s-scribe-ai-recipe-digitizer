import { RecipeCard } from "@/types/recipe";
import { v4 as uuidv4 } from 'uuid';
export const mockRecipe: RecipeCard = {
  id: uuidv4(),
  title: "Grandma's Famous Apple Pie",
  description: "A classic, heartwarming apple pie with a flaky, buttery crust and a perfectly spiced apple filling. Just like grandma used to make.",
  sourceImageUrl: "https://images.unsplash.com/photo-1562426509-5345278374cf?q=80&w=2574&auto=format&fit=crop",
  prepTime: "30 minutes",
  cookTime: "1 hour",
  servings: "8 slices",
  ingredients: [
    { id: uuidv4(), quantity: "2 1/2", unit: "cups", name: "all-purpose flour" },
    { id: uuidv4(), quantity: "1", unit: "cup", name: "unsalted butter, chilled and cubed" },
    { id: uuidv4(), quantity: "1/2", unit: "cup", name: "ice water" },
    { id: uuidv4(), quantity: "8", unit: "", name: "Granny Smith apples, peeled and sliced" },
    { id: uuidv4(), quantity: "3/4", unit: "cup", name: "granulated sugar" },
    { id: uuidv4(), quantity: "1/4", unit: "cup", name: "brown sugar" },
    { id: uuidv4(), quantity: "1", unit: "tsp", name: "cinnamon" },
    { id: uuidv4(), quantity: "1/4", unit: "tsp", name: "nutmeg" },
    { id: uuidv4(), quantity: "1", unit: "tbsp", name: "lemon juice" },
    { id: uuidv4(), quantity: "1", unit: "", name: "egg, beaten" },
  ],
  instructions: [
    { id: uuidv4(), step: 1, text: "For the crust, combine flour and a pinch of salt. Cut in the cold butter until the mixture resembles coarse crumbs. Gradually add ice water, tossing with a fork until a dough forms." },
    { id: uuidv4(), step: 2, text: "Divide the dough in half, flatten into disks, wrap in plastic, and refrigerate for at least 30 minutes." },
    { id: uuidv4(), step: 3, text: "Preheat oven to 425��F (220°C). On a floured surface, roll out one disk of dough and place it in a 9-inch pie plate." },
    { id: uuidv4(), step: 4, text: "In a large bowl, toss the sliced apples with sugars, spices, and lemon juice. Pour the filling into the crust." },
    { id: uuidv4(), step: 5, text: "Roll out the second disk of dough and place it over the filling. Trim, seal, and flute the edges. Cut slits in the top crust to vent. Brush with beaten egg." },
    { id: uuidv4(), step: 6, text: "Bake for 15 minutes, then reduce the temperature to 375°F (190°C) and bake for another 35-45 minutes, until the crust is golden and the filling is bubbly." },
    { id: uuidv4(), step: 7, text: "Let cool on a wire rack before serving. Enjoy!" },
  ],
  notes: "For an extra rich crust, you can substitute 1/4 cup of the ice water with cold buttermilk. The pie is best served warm, with a scoop of vanilla ice cream."
};