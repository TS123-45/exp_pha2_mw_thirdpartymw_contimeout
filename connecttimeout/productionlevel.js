const express = require("express");
const timeout = require("connect-timeout");
const app = express();

app.use(timeout("5s", { respond: false }));

// Stop processing after timeout
app.use((req, res, next) => {
  if (req.timedout) return;
  next();
});

app.get("/report", (req, res) => {
  setTimeout(() => {
    if (req.timedout) 
        return;
    req.clearTimeout();
    res.send("Report generated successfully");}, 4000);
});

app.listen(3000, () => {
  console.log("Server started");
});