import Recipe from "../models/Recipe.js";

const sampleRecipes = [
  {
    title: "Spaghetti Carbonara",
    category: "Dinner",
    ingredients: [
      "spaghetti",
      "eggs",
      "parmesan cheese",
      "pancetta",
      "black pepper",
    ],
    instructions:
      "Cook spaghetti, mix eggs with cheese, toss with pancetta and pasta, and finish with black pepper.",
    cookingTime: 20,
    servings: 2,
    difficulty: "Medium",
  },
  {
    title: "Classic Pancakes",
    category: "Breakfast",
    ingredients: ["flour", "milk", "eggs", "sugar", "baking powder", "salt"],
    instructions:
      "Combine ingredients into batter, pour onto a hot griddle, and cook until bubbles form before flipping.",
    cookingTime: 15,
    servings: 4,
    difficulty: "Easy",
  },
  {
    title: "Chocolate Cake",
    category: "Dessert",
    ingredients: [
      "flour",
      "cocoa powder",
      "sugar",
      "eggs",
      "butter",
      "baking soda",
      "milk",
    ],
    instructions:
      "Mix dry ingredients, add wet ingredients, bake until a toothpick comes out clean, and cool before serving.",
    cookingTime: 45,
    servings: 8,
    difficulty: "Medium",
  },
];

const seedSampleRecipes = async () => {
  try {
    const existingCount = await Recipe.countDocuments();
    if (existingCount === 0) {
      await Recipe.insertMany(sampleRecipes);
      console.log("Sample recipes seeded successfully.");
    }
  } catch (error) {
    console.error("Seed error:", error.message);
  }
};

export default seedSampleRecipes;
