const express = require('express');
const path = require('path');
const app = express();

// Serve the React build folder in production
app.use(express.static(path.join(__dirname, 'build')));

// Handle all routes by serving index.html (for React Router)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});