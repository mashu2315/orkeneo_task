const db = require("../config/db");

exports.createRestaurant = async (id, name) => {
  const query = `INSERT INTO restaurants (id, name) VALUES (?, ?)`;
  await db.execute(query, [id, name]);
};
