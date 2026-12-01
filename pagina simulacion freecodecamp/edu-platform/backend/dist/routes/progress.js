"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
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
exports.default = router;
//# sourceMappingURL=progress.js.map