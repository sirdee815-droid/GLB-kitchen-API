const errorHandler = (err, req, res, next) => {
  let statusCode = err.status ?? 500;
  let message = err.message ?? "Internal Server Error";

  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 404;
    message = "Recipe not found";
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((errorItem) => errorItem.message)
      .join(", ");
  }

  res.status(statusCode).json({ success: false, message });
};

export default errorHandler;
