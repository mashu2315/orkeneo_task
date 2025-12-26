const express = require("express");
const {
  addSale,
  getSummary
} = require("../controllers/salesController");

const router = express.Router();

router.post("/", addSale);
router.get("/summary", getSummary);

module.exports = router;
