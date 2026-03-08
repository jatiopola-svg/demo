const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Node.js on Vercel</h1><p>The demo is officially live!</p>');
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'Online', message: 'Hello from the backend!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app; // Export for Vercel's serverless environment
