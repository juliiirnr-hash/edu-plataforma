import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// GET /api/courses - listar todos los cursos
router.get('/', async (_req, res) => {
  const courses = await prisma.course.findMany({
    select: {
      id: true,
      title: true,
      description: true,
      category: true,
      level: true,
      publishedAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });
  res.json(courses);
});

// GET /api/courses/:id - obtener un curso por ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      progress: true,
    },
  });

  if (!course) {
    res.status(404).json({ error: 'Course not found' });
    return;
  }

  res.json(course);
});

export default router;
