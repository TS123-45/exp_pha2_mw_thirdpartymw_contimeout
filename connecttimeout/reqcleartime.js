const express = require("express");
const timeout = require("connect-timeout");

const app = express();

app.use(timeout("5s"));

app.get("/fast", (req, res) => {
  setTimeout(() => {
    req.clearTimeout(); 
    res.send("Completed early, timeout cleared");
  }, 7000); 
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