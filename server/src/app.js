import express from 'express';
import cors from 'cors';
import auth from './routes/auth.js';
import incidents from './routes/incidents.js';
import { requireAuth } from './middleware/auth.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api/auth', auth);
app.use('/api/incidents', requireAuth, incidents);
app.use(notFound);
app.use(errorHandler);

export default app;
