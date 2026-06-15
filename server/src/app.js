import compression from 'compression';
import cors from 'cors';
import express from 'express';
import healthRoutes from './routes/healthRoutes.js';
import jokeRoutes from './routes/jokeRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(compression());
app.use(cors({ origin: clientOrigin }));
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/jokes', jokeRoutes);

app.use(errorHandler);

export default app;
