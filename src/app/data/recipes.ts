export type Recipe = {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  ingredients?: string[];
  steps?: string[];
};

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Pasta Carbonara",
    description: "Creamy Italian pasta with bacon",
    image: "",
    prepTime: "30 min",
    ingredients: ["Pasta", "Bacon", "Eggs", "Parmesan"],
    steps: ["Boil pasta", "Fry bacon", "Mix eggs and cheese", "Combine all"],
  },
  {
    id: "2",
    title: "Avocado Toast",
    description: "Simple and healthy breakfast",
    image: "",
    prepTime: "10 min",
    ingredients: ["Bread", "Avocado", "Salt", "Lemon juice"],
    steps: ["Toast bread", "Mash avocado", "Spread on toast", "Add seasoning"],
  },
  {
    id: "3",
    title: "Chicken Salad",
    description: "Fresh salad with grilled chicken",
    image: "",
    prepTime: "20 min",
    ingredients: ["Chicken", "Lettuce", "Tomatoes", "Dressing"],
    steps: ["Grill chicken", "Chop vegetables", "Mix together", "Add dressing"],
  },
];
