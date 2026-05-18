import Recipe from "../models/Recipe.js";

const createClientError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.status = statusCode;
  return error;
};

const validateBusinessRules = (data = {}) => {
  if (
    data.cookingTime !== undefined &&
    (typeof data.cookingTime !== "number" || data.cookingTime < 1)
  ) {
    throw createClientError("Cooking time must be a positive number", 400);
  }

  if (
    data.servings !== undefined &&
    (typeof data.servings !== "number" || data.servings < 1)
  ) {
    throw createClientError("Servings must be a positive number", 400);
  }
};

const getAllRecipes = async (category) => {
  const filter = category ? { category } : {};
  return Recipe.find(filter).sort({ createdAt: -1 });
};

const createRecipe = async (recipeData) => {
  validateBusinessRules(recipeData);
  const recipe = new Recipe(recipeData);
  return recipe.save();
};

const getRecipeById = async (id) => {
  const recipe = await Recipe.findById(id);
  if (!recipe) {
    throw createClientError("Recipe not found", 404);
  }
  return recipe;
};

const updateRecipe = async (id, updateData) => {
  validateBusinessRules(updateData);
  const updatedRecipe = await Recipe.findByIdAndUpdate(
    id,
    {
      ...updateData,
      updatedAt: Date.now(),
    },
    {
      new: true,
      runValidators: true,
      context: "query",
    },
  );

  if (!updatedRecipe) {
    throw createClientError("Recipe not found", 404);
  }

  return updatedRecipe;
};

const deleteRecipe = async (id) => {
  const recipe = await Recipe.findByIdAndDelete(id);
  if (!recipe) {
    throw createClientError("Recipe not found", 404);
  }
  return recipe;
};

export default {
  getAllRecipes,
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
};
