interface HeaderProps {
  showMenuButton?: boolean
  onSidebarToggle?: () => void
}

export default function Header({ showMenuButton = false, onSidebarToggle }: HeaderProps) {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between h-14">
      <h1 className="text-xl font-bold text-white">EduPlatform</h1>
      {showMenuButton && (
        <button
          onClick={onSidebarToggle}
          className="md:hidden text-white p-2 hover:bg-slate-700 rounded"
          aria-label="Toggle sidebar"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}
    </header>
  )
}
