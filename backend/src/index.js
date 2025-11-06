require("dotenv").config();
const express = require("express");
const cors = require("cors");
const weather = require("./routes/weather");
const convert = require("./routes/convert");
const quote = require("./routes/quote");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/weather", weather);
app.use("/api/convert", convert);
app.use("/api/quote", quote);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on", PORT));
