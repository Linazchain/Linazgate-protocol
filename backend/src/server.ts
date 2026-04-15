import express, { Request, Response, NextFunction } from 'express';
import cors   from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

export const prisma = new PrismaClient();
const app  = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors({
  origin: (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(','),
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

app.get('/health', (_req, res) => {
  res.json({ status:'ok', timestamp:new Date().toISOString(), version:'1.0.0' });
});

import assetsRouter  from './routes/assets';
import tradesRouter  from './routes/trades';
import pricesRouter  from './routes/prices';
import statsRouter   from './routes/stats';
import authRouter    from './routes/auth';
import alertsRouter  from './routes/alerts';

app.use('/api/assets', assetsRouter);
app.use('/api/trades', tradesRouter);
app.use('/api/prices', pricesRouter);
app.use('/api/stats',  statsRouter);
app.use('/api/auth',   authRouter);
app.use('/api/alerts', alertsRouter);

app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({
    error:   'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 LinazGate API on port ${PORT} [${process.env.NODE_ENV ?? 'dev'}]`);
});

process.on('SIGINT', async () => { await prisma.$disconnect(); process.exit(0); });
