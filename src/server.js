require('dotenv').config();
const app = require('./app');
const { connectDatabase } = require('./config/db');

const port = parseInt(process.env.PORT, 10) || 4000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error('Missing MONGODB_URI in environment');
  process.exit(1);
}
if (!process.env.JWT_SECRET) {
  console.error('Missing JWT_SECRET in environment');
  process.exit(1);
}

connectDatabase(mongoUri)
  .then(() => {
    app.listen(port, () => {
      console.log(`Finance API listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });
