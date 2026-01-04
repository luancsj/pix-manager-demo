import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '../auth/AuthProvider'

export default function Header() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="flex items-center justify-between mb-6 sm:mb-8 bg-white px-4 sm:px-6 py-3 sm:py-4 rounded-xl shadow-md border border-slate-200">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="bg-sky-600 p-1.5 sm:p-2 rounded-lg">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-800">PIX Manager</h3>
          <p className="text-xs text-slate-500 hidden sm:block">Sistema de Gestão</p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        {user ? (
          <>
            <div className="hidden sm:flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-lg">
              <div className="bg-sky-100 p-2 rounded-full">
                <svg className="w-4 h-4 text-sky-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-medium text-slate-700">{user.name}</span>
            </div>
            {/* Mobile - apenas iniciais */}
            <div className="sm:hidden flex items-center justify-center bg-sky-100 w-8 h-8 rounded-full">
              <span className="text-sm font-bold text-sky-600">
                {user.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <button 
              className="text-xs sm:text-sm font-medium text-rose-600 hover:text-rose-700 bg-rose-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors"
              onClick={handleLogout}
            >
              Sair
            </button>
          </>
        ) : (
          <Link href="/login" className="text-sm font-medium text-sky-600 hover:text-sky-700">Entrar</Link>
        )}
      </div>
    </header>
  )
}
