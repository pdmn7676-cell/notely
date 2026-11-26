import express from "express";

const app = express();
const PORT = 3000;

app.get("/api/health", (req, res) => {
  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
