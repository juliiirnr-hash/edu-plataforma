/**
 * validate-course-content.js
 * Valida que un archivo JSON de curso cumpla con CourseSchema.
 *
 * Uso:
 *   node scripts/validate-course-content.js <ruta-al-json>
 *
 * Ejemplos:
 *   node scripts/validate-course-content.js public/content/bd1-mysql.json
 *   node scripts/validate-course-content.js public/content/bd2-postgres-nosql.json
 */

import { readFileSync } from 'fs';
import { CourseSchema } from '../src/schemas/course.schema.js';

const filePath = process.argv[2];

if (!filePath) {
  console.error('Uso: node scripts/validate-course-content.js <ruta-al-json>');
  process.exit(1);
}

try {
  const raw = readFileSync(filePath, 'utf-8');
  const data = JSON.parse(raw);

  CourseSchema.parse(data);

  console.log(`✅ ${filePath}: válido según CourseSchema`);
  console.log(`   Curso: ${data.title} (${data.id})`);
  console.log(`   Unidades: ${data.units.length}`);
  console.log(`   Exámenes parciales: ${data.exams.partial.length}`);
  console.log(`   Examen final: ${data.exams.final.questions.length} preguntas`);
  process.exit(0);
} catch (error) {
  if (error.name === 'ZodError') {
    console.error(`❌ ${filePath}: inválido según CourseSchema`);
    for (const issue of error.issues) {
      console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
    }
  } else {
    console.error(`❌ ${filePath}: ${error.message}`);
  }
  process.exit(1);
}
