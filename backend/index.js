
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const restaurantRoute = require("./routes/restaurantRoute");
const salesRoutes = require("./routes/salesRoute");
const errorHandler = require("./middlewares/errorHandlers");
const pool = require("./config/db"); 

const app = express();

app.use(cors());
app.use(express.json());

(async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected successfully.");
  } catch (err) {
    console.error("Database connection failed.");
    console.error(err.message);
    process.exit(1);
  }
})();

app.use("/restaurants", restaurantRoute);
app.use("/sales", salesRoutes);

app.use(errorHandler);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
