import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { loadCourses } from '@/services/contentService'
import { getProgress } from '@/services/progressService'
import type { CourseRegistry } from '@/schemas'

export default function Dashboard() {
  const [registry, setRegistry] = useState<CourseRegistry | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [levelFilter, setLevelFilter] = useState<string>('all')

  useEffect(() => {
    let cancelled = false
    loadCourses()
      .then((loaded) => {
        if (!cancelled) setRegistry(loaded)
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'No se pudieron cargar los cursos')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (error) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Cursos Disponibles</h1>
        <p className="text-gray-400">No se pudieron cargar los cursos: {error}</p>
      </div>
    )
  }

  if (!registry) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Cursos Disponibles</h1>
        <p className="text-gray-400">Cargando cursos…</p>
      </div>
    )
  }

  // Derivar categorías únicas de los cursos
  const categories = ['all', ...Array.from(new Set(registry.courses.map(c => c.category).filter(Boolean)))]

  // Filtrar cursos
  const filteredCourses = registry.courses.filter(course => {
    if (categoryFilter !== 'all' && course.category !== categoryFilter) return false
    if (levelFilter !== 'all' && course.level !== levelFilter) return false
    return true
  })

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Cursos Disponibles</h1>
      <p className="text-gray-400 mb-6">Selecciona un curso para comenzar</p>

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Categoría</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'Todas' : cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Nivel</label>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white"
          >
            <option value="all">Todos</option>
            <option value="beginner">Principiante</option>
            <option value="intermediate">Intermedio</option>
            <option value="advanced">Avanzado</option>
          </select>
        </div>
      </div>

      {/* Lista de cursos */}
      <div className="space-y-4 max-w-2xl">
        {filteredCourses.map((course) => {
          const progress = getProgress(course.id)
          const completedUnits = progress.completedUnits.length
          const isCompleted = progress.finalExam?.passed === true
          const isInProgress = completedUnits > 0 && !isCompleted

          return (
            <Link
              key={course.id}
              to={`/course/${course.id}`}
              className="block p-6 border border-slate-700 rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-semibold text-white">{course.title}</h2>
                {isCompleted && (
                  <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">Completado</span>
                )}
              </div>
              {course.description && (
                <p className="text-gray-400 text-sm mb-3">{course.description}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-400">
                {course.category && <span>{course.category}</span>}
                {course.level && <span>· {course.level}</span>}
                {course.estimatedHours && <span>· {course.estimatedHours}h</span>}
              </div>
              {isInProgress && (
                <div className="mt-3 text-sm text-blue-400">
                  {completedUnits} unidades completadas
                </div>
              )}
              {!isInProgress && !isCompleted && (
                <div className="mt-3 text-sm text-gray-500">
                  No iniciado
                </div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
