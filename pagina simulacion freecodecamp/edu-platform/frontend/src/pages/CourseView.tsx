import { useEffect, useState } from 'react'
import { Navigate, Outlet, useParams } from 'react-router-dom'
import { loadCourse } from '@/services/contentService'
import { getProgress } from '@/services/progressService'

export default function CourseView() {
  return (
    <div className="h-screen flex flex-col">
      <Outlet />
    </div>
  )
}

export function CourseLandingRedirect() {
  const { id: courseId = '' } = useParams()
  const [target, setTarget] = useState<string | null | undefined>(undefined)

  useEffect(() => {
    let cancelled = false
    loadCourse(courseId)
      .then((course) => {
        if (cancelled) return
        const sorted = [...course.units].sort((a, b) => a.order - b.order)
        const saved = getProgress(courseId).currentUnit
        const unitId = sorted.some((u) => u.id === saved) ? saved : sorted[0]?.id
        setTarget(unitId ? `/course/${courseId}/${unitId}` : null)
      })
      .catch(() => {
        if (!cancelled) setTarget(null)
      })
    return () => {
      cancelled = true
    }
  }, [courseId])

  if (target === undefined) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400">
        <p>Cargando curso…</p>
      </div>
    )
  }

  if (target === null) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400 p-6">
        <div>
          <p className="font-semibold text-white mb-2">No se pudo cargar el curso</p>
          <p className="text-sm">Verificá que el curso exista e intentá nuevamente.</p>
        </div>
      </div>
    )
  }

  return <Navigate to={target} replace />
}
