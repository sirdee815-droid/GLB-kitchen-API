import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters long"],
      maxlength: [100, "Title must be 100 characters or fewer"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: [
          "Breakfast",
          "Lunch",
          "Dinner",
          "Dessert",
          "Appetizer",
          "Snack",
          "Beverage",
        ],
        message:
          "Category must be one of Breakfast, Lunch, Dinner, Dessert, Appetizer, Snack, Beverage",
      },
    },
    ingredients: {
      type: [String],
      required: [true, "Ingredients are required"],
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "At least one ingredient is required",
      },
    },
    instructions: {
      type: String,
      required: [true, "Instructions are required"],
      minlength: [10, "Instructions must be at least 10 characters long"],
    },
    cookingTime: {
      type: Number,
      required: [true, "Cooking time is required"],
      min: [1, "Cooking time must be at least 1 minute"],
      max: [1440, "Cooking time must be 1440 minutes or less"],
    },
    servings: {
      type: Number,
      required: [true, "Servings is required"],
      min: [1, "Servings must be at least 1"],
      max: [50, "Servings must be 50 or fewer"],
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  },
);

recipeSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

recipeSchema.index({ category: 1 });

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;
