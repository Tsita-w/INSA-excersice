const express = require("express");
const rateLimiter = require("./rateLimiter");

const app = express();

app.set("trust proxy", true);

app.use(rateLimiter({windowMs: 60_000, max: 5}));

app.get("/", (req, res) => {
  res.send("Welcome! Try /ping to test the rate limiter 🚀");
});

app.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});