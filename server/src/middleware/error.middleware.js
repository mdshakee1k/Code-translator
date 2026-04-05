export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error("Error:", err.message);
  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server.",
  });
};
