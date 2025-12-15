import { useState, useEffect, useCallback, useMemo } from 'react'
import { SsgoiTransition } from '@ssgoi/react'
import { api, type ApplicationPublic, type ApplicationStats, type ApplicationFilter, type PaginatedResponse, type ApplicationUpdateInput } from '../api/client'
import { Input } from '@/components/ui/input'

// SSR data interface
interface SSRData {
  participants: PaginatedResponse<ApplicationPublic> | null
  stats: ApplicationStats | null
}

// Get SSR data from window if available
const getSSRData = (): SSRData | null => {
  if (typeof window !== 'undefined' && (window as unknown as { __SSR_DATA__?: SSRData }).__SSR_DATA__) {
    const data = (window as unknown as { __SSR_DATA__: SSRData }).__SSR_DATA__
    // Clear SSR data after use to prevent stale data on navigation
    delete (window as unknown as { __SSR_DATA__?: SSRData }).__SSR_DATA__
    return data
  }
  return null
}

export default function Participants() {
  // Get SSR data once on mount
  const ssrData = useMemo(() => getSSRData(), [])

  const [search, setSearch] = useState('')
  const [participants, setParticipants] = useState<ApplicationPublic[]>(ssrData?.participants?.data || [])
  const [stats, setStats] = useState<ApplicationStats | null>(ssrData?.stats || null)
  const [isLoading, setIsLoading] = useState(!ssrData?.participants)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(ssrData?.participants?.total_pages || 1)
  const [isInitialLoad, setIsInitialLoad] = useState(!!ssrData)

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false)
  const [editForm, setEditForm] = useState<ApplicationUpdateInput>({
    nickname: '',
    email: '',
    password: '',
    description: '',
    portal_url: '',
  })
  const [editError, setEditError] = useState<string | null>(null)
  const [editSuccess, setEditSuccess] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const fetchParticipants = useCallback(async () => {
    // Skip first fetch if we have SSR data and no filters applied
    if (isInitialLoad && !search && page === 1) {
      setIsInitialLoad(false)
      return
    }

    setIsLoading(true)
    try {
      const filterParams: ApplicationFilter = {
        page,
        page_size: 12,
        search: search || undefined,
      }
      const result = await api.getApplications(filterParams)
      setParticipants(result.data || [])
      setTotalPages(result.total_pages || 1)
    } catch (error) {
      console.error('Failed to fetch participants:', error)
    } finally {
      setIsLoading(false)
      setIsInitialLoad(false)
    }
  }, [search, page, isInitialLoad])

  const fetchStats = useCallback(async () => {
    // Skip if we already have SSR stats
    if (stats) return

    try {
      const result = await api.getStats()
      setStats(result)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }, [stats])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  useEffect(() => {
    fetchParticipants()
  }, [fetchParticipants])

  useEffect(() => {
    setPage(1)
  }, [search])

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editForm.email || !editForm.password) {
      setEditError('이메일과 비밀번호는 필수입니다.')
      return
    }

    setIsUpdating(true)
    setEditError(null)

    try {
      await api.updateApplication(editForm)
      setEditSuccess(true)
      fetchParticipants()
      setTimeout(() => {
        setShowEditModal(false)
        setEditSuccess(false)
        setEditForm({ nickname: '', email: '', password: '', description: '', portal_url: '' })
      }, 1500)
    } catch (err) {
      setEditError(err instanceof Error ? err.message : '수정에 실패했습니다.')
    } finally {
      setIsUpdating(false)
    }
  }

  const openEditModal = () => {
    setEditForm({ nickname: '', email: '', password: '', description: '', portal_url: '' })
    setEditError(null)
    setEditSuccess(false)
    setShowEditModal(true)
  }

  return (
    <SsgoiTransition id="/participants">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex max-w-5xl mx-auto flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-72 flex-col gap-2">
              <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-white">등록된 참가자</p>
              <p className="text-base font-normal leading-normal text-zinc-400">총 {stats?.total || 0}명</p>
            </div>
            <button
              onClick={openEditModal}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-zinc-300 hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">edit</span>
              내 정보 수정
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
              <p className="text-base font-medium leading-normal text-zinc-300">총 참가자</p>
              <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats?.total || 0}명</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-green-500/20 bg-green-500/5">
              <p className="text-base font-medium leading-normal text-green-400">승인됨</p>
              <p className="tracking-light text-2xl font-bold leading-tight text-green-400">{stats?.approved || 0}명</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-yellow-500/20 bg-yellow-500/5">
              <p className="text-base font-medium leading-normal text-yellow-400">대기중</p>
              <p className="tracking-light text-2xl font-bold leading-tight text-yellow-400">{stats?.pending || 0}명</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-center border-y border-white/10 py-4">
            <div className="grow">
              <label className="flex flex-col min-w-40 h-11 w-full">
                <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                  <div className="text-zinc-400 flex bg-white/5 items-center justify-center pl-4 rounded-l-lg">
                    <span className="material-symbols-outlined">search</span>
                  </div>
                  <input
                    className="flex w-full min-w-0 flex-1 rounded-r-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-white/5 h-full placeholder:text-zinc-400 px-4 pl-2 text-base"
                    placeholder="닉네임, 설명으로 검색..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </label>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="text-zinc-400">로딩 중...</div>
            </div>
          ) : participants.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <span className="material-symbols-outlined text-5xl text-zinc-600 mb-4">group_off</span>
              <p className="text-zinc-400">등록된 참가자가 없습니다</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {participants.map((participant) => (
                <div
                  key={participant.id}
                  className="flex flex-col gap-4 rounded-xl border border-white/10 p-5 bg-white/2 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-2xl text-primary">person</span>
                    </div>
                    <p className="font-bold text-lg text-white">{participant.nickname}</p>
                  </div>

                  {participant.description && (
                    <p className="text-sm text-zinc-300 line-clamp-3">{participant.description}</p>
                  )}

                  {participant.portal_url && (
                    <a
                      href={participant.portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline text-sm mt-auto"
                    >
                      <span className="material-symbols-outlined text-base">link</span>
                      <span className="truncate">{participant.portal_url}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-8">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    p === page ? 'bg-primary text-white' : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Edit Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
            <div className="min-h-full flex items-center justify-center p-4">
              <div className="bg-[#231b27] rounded-xl border border-white/10 max-w-lg w-full my-8">
                <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">내 정보 수정</h2>
                  <button onClick={() => setShowEditModal(false)} className="text-zinc-400 hover:text-white">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                {editSuccess ? (
                  <div className="text-center py-8">
                    <span className="material-symbols-outlined text-5xl text-green-400 mb-4">check_circle</span>
                    <p className="text-white text-lg">수정이 완료되었습니다!</p>
                  </div>
                ) : (
                  <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
                    {editError && (
                      <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                        {editError}
                      </div>
                    )}

                    <p className="text-zinc-400 text-sm">
                      등록된 이메일과 비밀번호를 입력하여 정보를 수정하세요.
                    </p>

                    <label className="flex flex-col gap-2">
                      <span className="text-white text-sm font-medium">이메일 <span className="text-red-400">*</span></span>
                      <Input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="등록된 이메일"
                        required
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="text-white text-sm font-medium">비밀번호 <span className="text-red-400">*</span></span>
                      <Input
                        type="password"
                        value={editForm.password}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, password: e.target.value }))}
                        placeholder="등록 시 설정한 비밀번호"
                        required
                      />
                    </label>

                    <hr className="border-white/10 my-2" />

                    <label className="flex flex-col gap-2">
                      <span className="text-white text-sm font-medium">새 닉네임</span>
                      <Input
                        value={editForm.nickname}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, nickname: e.target.value }))}
                        placeholder="변경할 닉네임 (비워두면 유지)"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="text-white text-sm font-medium">새 자기소개</span>
                      <textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="변경할 자기소개 (비워두면 유지)"
                        rows={3}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="text-white text-sm font-medium">새 Portal URL</span>
                      <Input
                        value={editForm.portal_url}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, portal_url: e.target.value }))}
                        placeholder="변경할 Portal URL (비워두면 유지)"
                      />
                    </label>

                    <div className="flex gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => setShowEditModal(false)}
                        className="flex-1 h-11 rounded-lg bg-white/5 text-zinc-300 hover:bg-white/10 transition-colors"
                      >
                        취소
                      </button>
                      <button
                        type="submit"
                        disabled={isUpdating}
                        className="flex-1 h-11 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                      >
                        {isUpdating ? '수정 중...' : '수정하기'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SsgoiTransition>
  )
}
