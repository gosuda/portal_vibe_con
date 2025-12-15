import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', icon: 'home', label: '홈' },
  { to: '/schedule', icon: 'calendar_month', label: '일정' },
  { to: '/prizes', icon: 'emoji_events', label: '상품' },
  { to: '/participants', icon: 'groups', label: '참가자' },
]

const moreItems = [
  { to: '/guide', icon: 'school', label: '가이드' },
  { to: '/faq', icon: 'help', label: 'FAQ' },
]

export default function Layout() {
  const location = useLocation()
  const [showMore, setShowMore] = useState(false)

  return (
    <div className="min-h-screen bg-background-dark font-display pb-16 md:pb-0">
      {/* Header - z-50 to stay above page transitions */}
      <header className="sticky top-0 z-50 w-full bg-background-dark/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <Link to="/" className="flex items-center gap-4 text-white">
              <img src="/favicon.svg" alt="Portal VibeCon" className="h-6 w-6" />
              <h2 className="text-lg font-bold leading-tight tracking-tight">포탈바이브콘</h2>
            </Link>

            <nav className="hidden md:flex items-center gap-9">
              <Link to="/" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
                홈
              </Link>
              <Link to="/schedule" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
                일정
              </Link>
              <Link to="/prizes" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
                상품
              </Link>
              <Link
                to="/participants"
                className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors"
              >
                참가자
              </Link>
              <Link to="/guide" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
                가이드
              </Link>
              <Link to="/faq" className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
                FAQ
              </Link>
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
      <main style={{ position: 'relative', height: 'calc(100vh - 64.8px)', overflowY: 'auto' }}>
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation - z-50 to stay above page transitions */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background-dark/95 backdrop-blur-sm border-t border-white/10 md:hidden">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center justify-center gap-1 px-3 py-2 transition-colors ${
                  isActive ? 'text-primary' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            )
          })}
          {/* More button */}
          <div className="relative">
            <button
              onClick={() => setShowMore(!showMore)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 transition-colors ${
                moreItems.some((item) => item.to === location.pathname)
                  ? 'text-primary'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span className="material-symbols-outlined text-xl">more_horiz</span>
              <span className="text-xs font-medium">더보기</span>
            </button>
            {/* More menu popup */}
            {showMore && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowMore(false)} />
                <div className="absolute bottom-full right-0 mb-2 bg-zinc-800 rounded-lg border border-white/10 shadow-lg overflow-hidden z-40">
                  {moreItems.map((item) => {
                    const isActive = location.pathname === item.to
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setShowMore(false)}
                        className={`flex items-center gap-3 px-4 py-3 transition-colors whitespace-nowrap ${
                          isActive ? 'text-primary bg-primary/10' : 'text-zinc-300 hover:bg-zinc-700'
                        }`}
                      >
                        <span className="material-symbols-outlined text-xl">{item.icon}</span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </nav>
    </div>
  )
}
