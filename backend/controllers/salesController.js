const { v4: uuidv4 } = require("uuid");
const Sales = require("../models/salesModel");

exports.addSale = async (req, res, next) => {
  try {
    const { restaurant_id, date, item_name, quantity_sold } = req.body;

    // Validation
    if (!restaurant_id || !date || !item_name || quantity_sold === undefined) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (typeof quantity_sold !== "number" || quantity_sold < 0) {
      return res.status(400).json({ message: "Quantity must be a positive number" });
    }

    if (!item_name.trim()) {
      return res.status(400).json({ message: "Item name cannot be empty" });
    }

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      return res.status(400).json({ message: "Date must be in YYYY-MM-DD format" });
    }

    await Sales.addSale({
      id: uuidv4(),
      restaurant_id,
      date,
      item_name: item_name.trim(),
      quantity_sold,
    });

    res.status(201).json({ message: "Sale added successfully" });
  } catch (err) {
    next(err);
  }
};

exports.getSummary = async (req, res, next) => {
  try {
    const { restaurant_id } = req.query;
    if (!restaurant_id)
      return res.status(400).json({ message: "restaurant_id required" });

    const summary = await Sales.getSummary(restaurant_id);
    res.json(summary);
  } catch (err) {
    next(err);
  }
};
