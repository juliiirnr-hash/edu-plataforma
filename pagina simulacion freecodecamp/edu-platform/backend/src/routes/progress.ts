import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// GET /api/progress/:userId/:courseId - obtener progreso de un usuario en un curso
router.get('/:userId/:courseId', async (req, res) => {
  const { userId, courseId } = req.params;

  const progress = await prisma.progress.findUnique({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
  });

  if (!progress) {
    res.status(404).json({ error: 'Progress not found' });
    return;
  }

  res.json(JSON.parse(JSON.stringify(progress)));
});

// POST /api/progress - guardar progreso de un usuario en un curso
router.post('/', async (req, res) => {
  const { userId, courseId, completedUnits, currentUnit } = req.body;

  if (!userId || !courseId) {
    res.status(400).json({ error: 'userId and courseId are required' });
    return;
  }

  const completedUnitsStr = Array.isArray(completedUnits)
    ? JSON.stringify(completedUnits)
    : completedUnits;

  const progress = await prisma.progress.upsert({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
    update: {
      completedUnits: completedUnitsStr,
      currentUnit,
      updatedAt: new Date(),
    },
    create: {
      userId,
      courseId,
      completedUnits: completedUnitsStr,
      currentUnit,
    },
  });

  res.status(200).json(JSON.parse(JSON.stringify(progress)));
});

export default router;
