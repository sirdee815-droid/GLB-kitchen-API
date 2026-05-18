import express from "express";
import recipeRoutes from "./routes/recipeRoutes.js";
import requestLogger from "./middleware/logger.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.use("/recipes", recipeRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
