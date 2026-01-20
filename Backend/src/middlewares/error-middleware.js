export const requireIdempotencyKey = (req, res, next) => {
  const key = req.headers["x-idempotency-key"];

  if (!key) {
    return res.status(400).json({
      message: "Missing x-idempotency-key header"
    });
  }

  req.idempotencyKey = key;
  next();
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Internal Server Error",
    error: err.message,
  });
}
