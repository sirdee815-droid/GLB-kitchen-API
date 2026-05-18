import recipeService from "../services/recipeService.js";

export const getRecipes = async (req, res, next) => {
  try {
    const recipes = await recipeService.getAllRecipes(req.query.category);
    res.json({ success: true, data: recipes });
  } catch (error) {
    next(error);
  }
};

export const createRecipe = async (req, res, next) => {
  try {
    const recipe = await recipeService.createRecipe(req.body);
    res.status(201).json({ success: true, data: recipe });
  } catch (error) {
    next(error);
  }
};

export const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await recipeService.getRecipeById(req.params.id);
    res.json({ success: true, data: recipe });
  } catch (error) {
    next(error);
  }
};

export const updateRecipe = async (req, res, next) => {
  try {
    const recipe = await recipeService.updateRecipe(req.params.id, req.body);
    res.json({ success: true, data: recipe });
  } catch (error) {
    next(error);
  }
};

export const deleteRecipe = async (req, res, next) => {
  try {
    await recipeService.deleteRecipe(req.params.id);
    res.json({ success: true, message: "Recipe deleted successfully" });
  } catch (error) {
    next(error);
  }
};
