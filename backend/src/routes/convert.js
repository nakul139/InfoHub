const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  const amount = parseFloat(req.query.amount);
  const to = (req.query.to || "USD").toUpperCase();
  if (Number.isNaN(amount)) return res.status(400).send("invalid amount");

  const rates = { USD: 0.012, EUR: 0.011 };
  if (!rates[to]) return res.status(400).send("unsupported currency");

  const result = (amount * rates[to]).toFixed(2);
  res.json({ amount, to, result });
});

module.exports = router;
