const express = require("express");
const router = express.Router();

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
  },
  { text: "Small steps every day.", author: "—" },
];

router.get("/", (req, res) => {
  const n = Math.floor(Math.random() * quotes.length);
  res.json(quotes[n]);
});

module.exports = router;
