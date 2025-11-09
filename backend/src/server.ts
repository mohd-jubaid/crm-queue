import 'dotenv/config';
import app from './app';
import { connectDB } from './db/connection';
import { config } from './config';
import './queues';

(async () => {
  await connectDB().then(() => console.log('Database Connected'))
    .catch(err => console.log('Error connecting with database ------->', err));
  app.listen(config.port, () => console.log(`API running on :${config.port}`));
})();
