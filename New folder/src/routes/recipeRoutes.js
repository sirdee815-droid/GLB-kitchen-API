import express from "express";
import * as recipeController from "../controllers/recipeController.js";

const router = express.Router();

router.get("/", recipeController.getRecipes);
router.post("/", recipeController.createRecipe);
router.get("/:id", recipeController.getRecipeById);
router.patch("/:id", recipeController.updateRecipe);
router.delete("/:id", recipeController.deleteRecipe);

export default router;
