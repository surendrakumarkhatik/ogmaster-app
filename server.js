const express = require('express');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 8080;
const DIST_DIR = path.join(__dirname, 'dist/og-master');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');

// Serve static files
app.use(express.static(DIST_DIR));

// Redirect all routes to index.html for Angular routing
app.get('*', (req, res) => {
  res.sendFile(INDEX_HTML);
});

app.listen(PORT, () => {
  console.log(`✅ Angular app running at: http://localhost:${PORT}`);
});
