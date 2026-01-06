const express = require("express");
const timeout = require("connect-timeout");

const app = express();

app.use(timeout("3s", { respond: false }));

app.get("/slow", (req, res) => {
  setTimeout(() => {
    if (req.timedout) {
      return res.status(503).send("Request timed out");
    }
    res.send("Finished before timeout");
  }, 5000);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});