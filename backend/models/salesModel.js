const db = require("../config/db");

exports.addSale = async (sale) => {
  const query = `
    INSERT INTO daily_sales
    (id, restaurant_id, date, item_name, quantity_sold)
    VALUES (?, ?, ?, ?, ?)
  `;
  const values = [
    sale.id,
    sale.restaurant_id,
    sale.date,
    sale.item_name,
    sale.quantity_sold,
  ];
  await db.execute(query, values);
};

exports.getSummary = async (restaurantId) => {
  const [totalRows] = await db.execute(
    `SELECT SUM(quantity_sold) as totalItems FROM daily_sales WHERE restaurant_id=?`,
    [restaurantId]
  );

  const [topItemsRows] = await db.execute(
    `SELECT item_name, SUM(quantity_sold) as qty
     FROM daily_sales
     WHERE restaurant_id=?
     GROUP BY item_name
     ORDER BY qty DESC
     LIMIT 3`,
    [restaurantId]
  );

  const [daysRows] = await db.execute(
    `SELECT COUNT(DISTINCT date) as daysTracked
     FROM daily_sales WHERE restaurant_id=?`,
    [restaurantId]
  );

  return {
    totalItems: totalRows[0]?.totalItems || 0,
    topItems: topItemsRows || [],
    daysTracked: daysRows[0]?.daysTracked || 0,
  };
};
