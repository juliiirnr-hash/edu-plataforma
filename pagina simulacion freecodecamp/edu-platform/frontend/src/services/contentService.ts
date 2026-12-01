import { CourseRegistrySchema, CourseSchema, type Course, type Unit, type CourseRegistry } from '@/schemas';

const courseCache = new Map<string, Course>();

export async function loadCourses(): Promise<CourseRegistry> {
  const response = await fetch('/courses.json');
  if (!response.ok) {
    throw new Error(`Failed to load courses.json: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  return CourseRegistrySchema.parse(data);
}

export async function loadCourse(id: string): Promise<Course> {
  if (courseCache.has(id)) {
    return courseCache.get(id)!;
  }

  const registry = await loadCourses();
  const courseMeta = registry.courses.find(c => c.id === id);

  if (!courseMeta) {
    throw new Error(`Course ${id} not found in registry`);
  }

  const response = await fetch(courseMeta.file);
  if (!response.ok) {
    throw new Error(`Failed to load course file ${courseMeta.file}: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  const course = CourseSchema.parse(data);

  courseCache.set(id, course);
  return course;
}

export async function loadUnit(courseId: string, unitId: string): Promise<Unit> {
  const course = await loadCourse(courseId);
  const unit = course.units.find(u => u.id === unitId);

  if (!unit) {
    throw new Error(`Unit ${unitId} not found in course ${courseId}`);
  }

  return unit;
}

export function clearCache(): void {
  courseCache.clear();
}
