import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background-dark font-display">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full bg-background-dark/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <Link to="/" className="flex items-center gap-4 text-white">
              <div className="text-primary h-6 w-6">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor" />
                </svg>
              </div>
              <h2 className="text-lg font-bold leading-tight tracking-tight">포탈바이브콘</h2>
            </Link>

            <nav className="hidden md:flex items-center gap-9">
              <Link to="/" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">홈</Link>
              <Link to="/schedule" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">일정</Link>
              <Link to="/prizes" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">상품</Link>
              <Link to="/participants" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">참가자</Link>
              <Link to="/faq" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">FAQ</Link>
            </nav>

            <Link
              to="/register"
              className="flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors"
            >
              등록하기
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>
    </div>
  )
}
