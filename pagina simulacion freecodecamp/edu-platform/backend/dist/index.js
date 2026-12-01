"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cors_2 = require("./middleware/cors");
const courses_1 = __importDefault(require("./routes/courses"));
const progress_1 = __importDefault(require("./routes/progress"));
const upload_1 = __importDefault(require("./routes/upload"));
const client_1 = require("@prisma/client");
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 3001;
const prisma = new client_1.PrismaClient();
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
});
app.use(cors_2.corsMiddleware);
app.use((0, cors_1.default)({ origin: process.env.CORS_ORIGIN || 'http://localhost:5174' }));
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
app.use('/api/courses', courses_1.default);
app.use('/api/progress', progress_1.default);
app.use('/api/upload', upload_1.default);
// Error handler
app.use((err, _req, res, _next) => {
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
//# sourceMappingURL=index.js.map