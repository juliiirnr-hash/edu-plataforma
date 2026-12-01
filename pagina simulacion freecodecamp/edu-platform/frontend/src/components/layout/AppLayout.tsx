import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from './Header'
import Sidebar from '../panels/Sidebar'
import TheoryPanel from '../panels/TheoryPanel'
import EditorPanel from '../panels/EditorPanel'
import { loadCourse, loadUnit } from '@/services/contentService'
import { getProgress, markUnitComplete, setCurrentUnit } from '@/services/progressService'
import type { Unit } from '@/schemas'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { id: courseId = '', unitId = '' } = useParams()
  const navigate = useNavigate()
  const [units, setUnits] = useState<Unit[]>([])
  const [unit, setUnit] = useState<Unit | null>(null)
  const [unitError, setUnitError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [completedUnits, setCompletedUnits] = useState<string[]>([])
  const [blocked, setBlocked] = useState<{ blocked: boolean; examId: string | null; message: string } | null>(null)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    setError(null)
    loadCourse(courseId)
      .then((course) => {
        if (cancelled) return
        setUnits([...course.units].sort((a, b) => a.order - b.order))
        setIsLoading(false)
      })
      .catch((e: unknown) => {
        if (cancelled) return
        setError(e instanceof Error ? e.message : 'No se pudo cargar el curso')
        setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [courseId])

  useEffect(() => {
    if (!courseId || !unitId) {
      return
    }
    let cancelled = false
    setUnit(null)
    setUnitError(null)
    loadUnit(courseId, unitId)
      .then((loaded) => {
        if (!cancelled) setUnit(loaded)
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setUnitError(e instanceof Error ? e.message : 'No se pudo cargar la unidad')
        }
      })
    return () => {
      cancelled = true
    }
  }, [courseId, unitId])

  useEffect(() => {
    if (courseId && unitId) {
      setCurrentUnit(courseId, unitId)
    }
  }, [courseId, unitId])

  useEffect(() => {
    setCompletedUnits(courseId ? getProgress(courseId).completedUnits : [])
  }, [courseId])

  useEffect(() => {
    if (!courseId || !unitId || units.length === 0) return

    const progress = getProgress(courseId)
    const exams = progress.exams
    const sortedUnits = [...units].sort((a, b) => a.order - b.order)
    const currentUnit = sortedUnits.find((u) => u.id === unitId)

    if (!currentUnit) {
      setBlocked(null)
      return
    }

    // Regla secuencial: no se puede acceder a unidad N sin completar 1..N-1
    const priorUnits = sortedUnits.filter((u) => u.order < currentUnit.order)
    const allPriorCompleted = priorUnits.every((u) => completedUnits.includes(u.id))

    if (!allPriorCompleted) {
      const firstPending = priorUnits.find((u) => !completedUnits.includes(u.id))
      if (!firstPending) {
        setBlocked(null)
        return
      }
      setBlocked({
        blocked: true,
        examId: null,
        message: `Primero completa la unidad "${firstPending.title}" antes de continuar`,
      })
      return
    }

    // Hitos de examen
    const unit4 = sortedUnits.find((u) => u.order === 4)
    const unit8 = sortedUnits.find((u) => u.order === 8)
    const lastUnit = sortedUnits[sortedUnits.length - 1]

    if (unit4 && currentUnit.id === unit4.id && !exams['partial-1']?.passed) {
      setBlocked({
        blocked: true,
        examId: 'partial-1',
        message: 'Debes aprobar Examen Parcial 1 para continuar',
      })
      return
    }

    if (unit8 && currentUnit.id === unit8.id && !exams['partial-2']?.passed) {
      setBlocked({
        blocked: true,
        examId: 'partial-2',
        message: 'Debes aprobar Examen Parcial 2 para continuar',
      })
      return
    }

    if (currentUnit.id === lastUnit.id && !exams['final']?.passed) {
      setBlocked({
        blocked: true,
        examId: 'final',
        message: 'Debes aprobar el Examen Final para completar el curso',
      })
      return
    }

    setBlocked(null)
  }, [courseId, unitId, units, completedUnits])

  const handleComplete = useCallback(() => {
    if (!courseId || !unitId) return
    if (blocked?.blocked) return
    markUnitComplete(courseId, unitId)
    setCompletedUnits(getProgress(courseId).completedUnits)
  }, [courseId, unitId, blocked])

  const quiz = unit && unit.content.type === 'teorico-quiz' ? unit.content.quiz : []

  const sortedUnits = [...units].sort((a, b) => a.order - b.order)
  const progress = getProgress(courseId)
  const exams = progress.exams
  const blockedUnitIds = new Set(sortedUnits.filter((u) => {
    if (completedUnits.includes(u.id)) return false
    const priorUnits = sortedUnits.filter((p) => p.order < u.order)
    const allPriorCompleted = priorUnits.every((p) => completedUnits.includes(p.id))
    if (!allPriorCompleted) return true
    const unit4 = sortedUnits.find((p) => p.order === 4)
    const unit8 = sortedUnits.find((p) => p.order === 8)
    const lastUnit = sortedUnits[sortedUnits.length - 1]
    if (unit4 && u.id === unit4.id && !exams['partial-1']?.passed) return true
    if (unit8 && u.id === unit8.id && !exams['partial-2']?.passed) return true
    if (u.id === lastUnit.id && !exams['final']?.passed) return true
    return false
  }).map((u) => u.id))

  const sidebar = (
    <Sidebar
      units={units}
      activeUnitId={unitId}
      courseId={courseId}
      completedUnits={completedUnits}
      blockedUnitIds={Array.from(blockedUnitIds)}
      isLoading={isLoading}
      error={error}
    />
  )

  return (
    <div className="h-screen flex flex-col">
      <Header showMenuButton={true} onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col md:grid md:grid-cols-[20%_45%_35%] overflow-hidden">
        <aside className="hidden md:block border-r border-slate-700 bg-slate-900 overflow-y-auto">
          {sidebar}
        </aside>
        <main className="flex-1 border-r border-slate-700 bg-slate-900 overflow-y-auto md:border-r">
          {blocked?.blocked ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8">
              <div className="max-w-md">
                <p className="font-semibold text-white mb-4">{blocked.message}</p>
                {blocked.examId && (
                  <button
                    onClick={() => navigate(`/course/${courseId}/exam/${blocked.examId}`)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Ir al examen
                  </button>
                )}
                {!blocked.examId && (
                  <p className="text-sm mt-2">Completá las unidades previas para desbloquear este contenido.</p>
                )}
              </div>
            </div>
          ) : unitError ? (
            <div className="h-full flex items-center justify-center text-gray-400 p-6">
              <div>
                <p className="font-semibold text-white mb-2">No se pudo cargar la unidad</p>
                <p className="text-sm">{unitError}</p>
              </div>
            </div>
          ) : (
            <TheoryPanel content={unit?.content.markdown} />
          )}
        </main>
        <aside className="flex-1 bg-slate-900 overflow-y-auto">
          {!blocked?.blocked && (
            <EditorPanel
              lessonType={unit?.type ?? 'laboratorio'}
              quiz={quiz}
              onComplete={handleComplete}
            />
          )}
        </aside>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-700 z-50 md:hidden overflow-y-auto">
            {sidebar}
          </aside>
        </>
      )}
    </div>
  )
}
