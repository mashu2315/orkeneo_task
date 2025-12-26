module.exports = (err, req, res, next) => {
  console.error("Error:", err);

  // MySQL Error Handling
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ message: "Duplicate entry" });
  }

  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(404).json({ message: "Referenced record not found" });
  }

  if (err.code === "ER_BAD_FIELD_ERROR") {
    return res.status(400).json({ message: "Invalid field" });
  }

  // Default error
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};
