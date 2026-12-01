import { useNavigate } from 'react-router-dom'
import type { Unit } from '@/schemas'

interface SidebarProps {
  units: Unit[]
  activeUnitId: string
  courseId: string
  completedUnits: string[]
  blockedUnitIds: string[]
  isLoading: boolean
  error: string | null
}

export default function Sidebar({ units, activeUnitId, courseId, completedUnits, blockedUnitIds, isLoading, error }: SidebarProps) {
  const navigate = useNavigate()

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        <p>Cargando unidades…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-full p-4 text-gray-400">
        <p className="font-semibold text-white mb-2">No se pudo cargar el curso</p>
        <p className="text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className="h-full">
      <h2 className="px-4 py-3 text-sm font-semibold text-gray-400 uppercase tracking-wider">
        Unidades
      </h2>
      <ul className="space-y-1">
        {units.map((unit) => {
          const completed = completedUnits.includes(unit.id)
          const isBlocked = blockedUnitIds.includes(unit.id)
          return (
            <li key={unit.id}>
              <button
                onClick={() => isBlocked ? undefined : navigate(`/course/${courseId}/${unit.id}`)}
                onMouseEnter={() => isBlocked ? undefined : undefined}
                className={`w-full text-left px-4 py-2 flex items-center gap-3 transition-colors ${
                  isBlocked
                    ? 'text-gray-500 hover:bg-slate-800 cursor-not-allowed'
                    : activeUnitId === unit.id
                      ? 'bg-slate-800 text-white'
                      : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                {completed ? (
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : isBlocked ? (
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-gray-500" />
                )}
                <span className="flex-1">{unit.title}</span>
                {isBlocked && <span className="text-xs text-gray-500 ml-2">🔒</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
