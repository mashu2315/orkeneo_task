const { v4: uuidv4 } = require("uuid");
const Restaurant = require("../models/restaurantModel");

exports.createRestaurant = async (req, res, next) => {
  try {
    const { name } = req.body;
    
    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Restaurant name is required" });
    }

    const id = uuidv4();
    await Restaurant.createRestaurant(id, name.trim());

    res.status(201).json({ id, name: name.trim() });
  } catch (err) {
    console.log("Error:",err);

    next(err);
  }
};
