// import express from 'express';

// const app = express();
// const PORT = 3001;

// app.get('/api/health', (req, res) => {
//   res.send('ok');
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

import express from "express";

const app = express();
const PORT = 3000;

app.get("/api/health", (req, res) => {
  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
