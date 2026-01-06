const express = require("express");
const timeout = require("connect-timeout");
const app = express();

app.use(timeout("4s"));
app.use(haltOnTimeout);

function haltOnTimeout(req, res, next) {
  if (req.timedout) 
    return;
  next();
}

app.get("/data", (req, res) => {
  setTimeout(() => {
    if (req.timedout) 
      return;
    res.send("Data loaded");}, 6000);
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