import 'dotenv/config';
import app from './src/app.js';
import { connectDatabase } from './src/config/database.js';

const port = process.env.PORT || 5000;

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Joke Jar API listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB.');
    console.error(error.message);
    process.exit(1);
  });
