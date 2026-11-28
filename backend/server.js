const express = require('express');
const cors = require('cors');
const apiRouter = require('./routes/api');

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '50kb' }));
app.use('/api', apiRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Request body must contain valid JSON' });
  if (error.message === 'Origin is not allowed by CORS') return res.status(403).json({ error: error.message });
  const status = error.status || 500;
  return res.status(status).json({ error: status === 500 ? 'Internal server error' : error.message });
});

if (require.main === module) {
  const port = Number(process.env.PORT || 4000);
  app.listen(port, () => console.log(`TravelEase LK API listening on port ${port}`));
}

module.exports = app;
