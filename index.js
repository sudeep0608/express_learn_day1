const express = require('express');
require('dotenv').config();
const app = express();
app.get('/', (req, res) => {
  res.send('the is js');
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`The port path is https://localhost:${PORT}`);
});
