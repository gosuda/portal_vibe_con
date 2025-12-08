import { useState, useEffect, useCallback } from 'react'
import { SsgoiTransition } from '@ssgoi/react'
import { api, type ApplicationAdmin, type ApplicationStats, type ApplicationFilter } from '../api/client'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const roleLabels: Record<string, string> = {
  developer: '개발자',
  designer: '디자이너',
  pm: 'PM',
  other: '기타',
}

const statusLabels: Record<string, string> = {
  pending: '대기중',
  approved: '승인',
  rejected: '거절',
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  approved: 'bg-green-500/20 text-green-400',
  rejected: 'bg-red-500/20 text-red-400',
}

export default function Admin() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Dashboard state
  const [applications, setApplications] = useState<ApplicationAdmin[]>([])
  const [stats, setStats] = useState<ApplicationStats | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedApp, setSelectedApp] = useState<ApplicationAdmin | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)
    setIsLoading(true)

    try {
      // Test authentication by fetching applications
      await api.adminGetApplications(password, { page: 1, page_size: 1 })
      setIsAuthenticated(true)
      sessionStorage.setItem('adminPassword', password)
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : '인증에 실패했습니다')
    } finally {
      setIsLoading(false)
    }
  }

  // Check for stored password on mount
  useEffect(() => {
    const storedPassword = sessionStorage.getItem('adminPassword')
    if (storedPassword) {
      setPassword(storedPassword)
      // Verify it still works
      api.adminGetApplications(storedPassword, { page: 1, page_size: 1 })
        .then(() => setIsAuthenticated(true))
        .catch(() => sessionStorage.removeItem('adminPassword'))
    }
  }, [])

  const fetchApplications = useCallback(async () => {
    if (!isAuthenticated) return
    setIsLoading(true)

    try {
      const filterParams: ApplicationFilter = {
        page,
        page_size: 20,
        search: search || undefined,
        status: filter !== 'all' ? filter : undefined,
      }
      const result = await api.adminGetApplications(password, filterParams)
      setApplications(result.data || [])
      setTotalPages(result.total_pages || 1)
    } catch (error) {
      console.error('Failed to fetch applications:', error)
    } finally {
      setIsLoading(false)
    }
  }, [isAuthenticated, password, filter, search, page])

  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) return
    try {
      const result = await api.getStats()
      setStats(result)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (isAuthenticated) {
      fetchApplications()
      fetchStats()
    }
  }, [isAuthenticated, fetchApplications, fetchStats])

  useEffect(() => {
    setPage(1)
  }, [filter, search])

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      await api.adminUpdateStatus(password, id, newStatus)
      fetchApplications()
      fetchStats()
      setSelectedApp(null)
    } catch (error) {
      alert(error instanceof Error ? error.message : '상태 변경에 실패했습니다')
    }
  }

  const handleExport = async () => {
    try {
      const csv = await api.adminExportCSV(password)
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `applications_${new Date().toISOString().split('T')[0]}.csv`
      link.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      alert(error instanceof Error ? error.message : '내보내기에 실패했습니다')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPassword('')
    sessionStorage.removeItem('adminPassword')
  }

  // Login Form
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white/5 rounded-xl p-8 border border-white/10">
            <div className="flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-5xl text-primary">admin_panel_settings</span>
            </div>
            <h1 className="text-2xl font-bold text-white text-center mb-2">관리자 로그인</h1>
            <p className="text-zinc-400 text-center mb-6">관리자 비밀번호를 입력하세요</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호"
                autoFocus
              />

              {authError && (
                <p className="text-red-400 text-sm text-center">{authError}</p>
              )}

              <button
                type="submit"
                disabled={isLoading || !password}
                className="w-full h-12 rounded-lg bg-primary text-white font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                {isLoading ? '확인 중...' : '로그인'}
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // Dashboard
  return (
    <SsgoiTransition id="/admin">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">관리자 대시보드</h1>
            <p className="text-zinc-400 mt-1">참가 신청 관리</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">download</span>
              CSV 내보내기
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-zinc-400 hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">logout</span>
              로그아웃
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="rounded-lg p-4 border border-white/10 bg-white/5">
            <p className="text-zinc-400 text-sm">전체</p>
            <p className="text-2xl font-bold text-white">{stats?.total || 0}</p>
          </div>
          <div className="rounded-lg p-4 border border-yellow-500/20 bg-yellow-500/5">
            <p className="text-yellow-400 text-sm">대기중</p>
            <p className="text-2xl font-bold text-yellow-400">{stats?.pending || 0}</p>
          </div>
          <div className="rounded-lg p-4 border border-green-500/20 bg-green-500/5">
            <p className="text-green-400 text-sm">승인</p>
            <p className="text-2xl font-bold text-green-400">{stats?.approved || 0}</p>
          </div>
          <div className="rounded-lg p-4 border border-red-500/20 bg-red-500/5">
            <p className="text-red-400 text-sm">거절</p>
            <p className="text-2xl font-bold text-red-400">{stats?.rejected || 0}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-grow">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="이름, 이메일, 팀으로 검색..."
              className="h-11"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-primary/20 text-primary'
                    : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                }`}
              >
                {f === 'all' ? '전체' : statusLabels[f]}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">이름</th>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">이메일</th>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">역할</th>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">유형</th>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">상태</th>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">신청일</th>
                  <th className="text-left text-zinc-400 text-sm font-medium px-4 py-3">액션</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-zinc-400">
                      로딩 중...
                    </td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-zinc-400">
                      신청이 없습니다
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr key={app.id} className="hover:bg-white/[.02]">
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="text-white font-medium hover:text-primary transition-colors"
                        >
                          {app.name}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-zinc-300">{app.email}</td>
                      <td className="px-4 py-3 text-zinc-300">{roleLabels[app.role] || app.role}</td>
                      <td className="px-4 py-3 text-zinc-300">
                        {app.participation_type === 'solo' ? '개인' : '팀'}
                        {app.team_name && ` (${app.team_name})`}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusColors[app.status]}`}>
                          {statusLabels[app.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-zinc-400 text-sm">
                        {new Date(app.created_at).toLocaleDateString('ko-KR')}
                      </td>
                      <td className="px-4 py-3">
                        <Select
                          value={app.status}
                          onValueChange={(value) => handleStatusChange(app.id, value)}
                        >
                          <SelectTrigger className="h-8 w-24 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">대기중</SelectItem>
                            <SelectItem value="approved">승인</SelectItem>
                            <SelectItem value="rejected">거절</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                  p === page
                    ? 'bg-primary text-white'
                    : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Detail Modal */}
        {selectedApp && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#231b27] rounded-xl border border-white/10 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">신청 상세</h2>
                  <button
                    onClick={() => setSelectedApp(null)}
                    className="text-zinc-400 hover:text-white"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-zinc-400 text-sm">이름</p>
                    <p className="text-white">{selectedApp.name}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">이메일</p>
                    <p className="text-white">{selectedApp.email}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">전화번호</p>
                    <p className="text-white">{selectedApp.phone}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">소속</p>
                    <p className="text-white">{selectedApp.organization || '-'}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">역할</p>
                    <p className="text-white">{roleLabels[selectedApp.role]}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">참가 유형</p>
                    <p className="text-white">
                      {selectedApp.participation_type === 'solo' ? '개인' : '팀'}
                      {selectedApp.team_name && ` - ${selectedApp.team_name}`}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">팀 인원</p>
                    <p className="text-white">{selectedApp.team_size}명</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">팀원 모집</p>
                    <p className="text-white">{selectedApp.looking_for_team ? '예' : '아니오'}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">스킬 레벨</p>
                    <p className="text-white">
                      {selectedApp.skill_level === 'beginner' ? '초급' :
                       selectedApp.skill_level === 'intermediate' ? '중급' : '고급'}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">GitHub</p>
                    <p className="text-white">
                      {selectedApp.github_url ? (
                        <a href={selectedApp.github_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          {selectedApp.github_url}
                        </a>
                      ) : '-'}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-zinc-400 text-sm">기술 스택</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedApp.tech_stack?.map((tech) => (
                        <span key={tech} className="px-2 py-1 rounded bg-white/5 text-white text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">티셔츠 사이즈</p>
                    <p className="text-white">{selectedApp.tshirt_size || '-'}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">식이 제한</p>
                    <p className="text-white">{selectedApp.dietary || '-'}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">유입 경로</p>
                    <p className="text-white">{selectedApp.source || '-'}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400 text-sm">신청일</p>
                    <p className="text-white">{new Date(selectedApp.created_at).toLocaleString('ko-KR')}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-zinc-400 text-sm mb-2">상태 변경</p>
                  <div className="flex gap-2">
                    {(['pending', 'approved', 'rejected'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(selectedApp.id, status)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedApp.status === status
                            ? statusColors[status]
                            : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                        }`}
                      >
                        {statusLabels[status]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </SsgoiTransition>
  )
}
