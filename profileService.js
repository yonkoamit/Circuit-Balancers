const express = require("express");
const app = express();
const PORT = 3001;

app.get("/profile/:userId", (req, res) => {
  const profiles = {
    1: { name: "Alice", age: 30 },
    2: { name: "Bob", age: 25 },
  };
  const profile = profiles[req.params.userId] || { error: "Profile not found" };
  res.json(profile);
});

app.listen(PORT, () => {
  console.log(`Profile service running on port ${PORT}`);
});
