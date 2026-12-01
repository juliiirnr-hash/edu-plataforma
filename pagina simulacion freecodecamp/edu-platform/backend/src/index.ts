import express from 'express';
import cors from 'cors';
import { corsMiddleware } from './middleware/cors';
import coursesRouter from './routes/courses';
import progressRouter from './routes/progress';
import uploadRouter from './routes/upload';
import { PrismaClient } from '@prisma/client';

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const prisma = new PrismaClient();

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

app.use(corsMiddleware);
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5174' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/courses', coursesRouter);
app.use('/api/progress', progressRouter);
app.use('/api/upload', uploadRouter);

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error handler:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

app.listen(PORT, () => {
  console.log(`EduPlatform backend listening on port ${PORT}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
