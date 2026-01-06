const express = require("express");
const timeout = require("connect-timeout");

const app = express();

app.use(timeout("5s"));

app.get("/", (req, res) => {
    setTimeout(() => {
    res.send("Response sent within time");},7000);
});

app.use((err, req, res, next) => {
  if (err.timeout) {
    return res.status(503).send("Request timed out");
  }
  next(err);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
