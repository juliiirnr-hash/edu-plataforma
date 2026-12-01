INSERT INTO "User" (id, email, name) VALUES ('user-1', 'user@example.com', 'Usuario Prueba') ON CONFLICT (id) DO NOTHING;
INSERT INTO "Course" (id, title, description, category, level, "createdAt", "updatedAt") VALUES ('bd1-mysql', 'Bases de Datos 1 - MySQL', 'Curso de MySQL', 'Bases de Datos', 'beginner', now(), now()) ON CONFLICT (id) DO NOTHING;
