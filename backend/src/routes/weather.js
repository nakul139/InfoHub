const express = require("express");
const router = express.Router();
const axios = require("axios");

router.get("/", async (req, res) => {
  const city = (req.query.city || "").trim();
  if (!city) return res.status(400).send("city required");

  try {
    if (process.env.OPENWEATHER_KEY) {
      const key = process.env.OPENWEATHER_KEY;
      const r = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        { params: { q: city, appid: key, units: "metric" } }
      );
      const d = r.data;
      return res.json({
        city: d.name,
        tempC: d.main.temp,
        condition: d.weather[0].main,
      });
    }

    // Mock fallback
    return res.json({ city, tempC: 28, condition: "Sunny (mock)" });
  } catch (err) {
    return res.status(500).send("Failed to fetch weather");
  }
});

module.exports = router;
