import { useState, useEffect, useCallback, useMemo } from 'react'
import { SsgoiTransition } from '@ssgoi/react'
import { api, type Application, type ApplicationStats, type ApplicationFilter, type PaginatedResponse } from '../api/client'

type FilterType = 'all' | 'solo' | 'team'

const roleLabels: Record<string, string> = {
  developer: '개발자',
  designer: '디자이너',
  pm: 'PM',
  other: '기타',
}

// SSR data interface
interface SSRData {
  participants: PaginatedResponse<Application> | null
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

  const [filter, setFilter] = useState<FilterType>('all')
  const [search, setSearch] = useState('')
  const [participants, setParticipants] = useState<Application[]>(ssrData?.participants?.data || [])
  const [stats, setStats] = useState<ApplicationStats | null>(ssrData?.stats || null)
  const [isLoading, setIsLoading] = useState(!ssrData?.participants)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(ssrData?.participants?.total_pages || 1)
  const [isInitialLoad, setIsInitialLoad] = useState(!!ssrData)

  const fetchParticipants = useCallback(async () => {
    // Skip first fetch if we have SSR data and no filters applied
    if (isInitialLoad && filter === 'all' && !search && page === 1) {
      setIsInitialLoad(false)
      return
    }

    setIsLoading(true)
    try {
      const filterParams: ApplicationFilter = {
        page,
        page_size: 12,
        search: search || undefined,
        type: filter !== 'all' ? filter : undefined,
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
  }, [filter, search, page, isInitialLoad])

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
  }, [filter, search])

  return (
    <SsgoiTransition id="/participants">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex max-w-5xl mx-auto flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-72 flex-col gap-2">
            <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-white">등록된 참가자</p>
            <p className="text-base font-normal leading-normal text-zinc-400">
              총 {stats?.total || 0}명
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
            <p className="text-base font-medium leading-normal text-zinc-300">총 참가자</p>
            <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats?.total || 0}명</p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
            <p className="text-base font-medium leading-normal text-zinc-300">구성된 팀</p>
            <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats?.teams || 0}팀</p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
            <p className="text-base font-medium leading-normal text-zinc-300">팀원 모집 중</p>
            <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats?.looking_for_team || 0}명</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center border-y border-white/10 py-4">
          <div className="flex-grow">
            <label className="flex flex-col min-w-40 h-11 w-full">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-zinc-400 flex bg-white/5 items-center justify-center pl-4 rounded-l-lg">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input
                  className="flex w-full min-w-0 flex-1 rounded-r-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-white/5 h-full placeholder:text-zinc-400 px-4 pl-2 text-base"
                  placeholder="이름 또는 팀으로 검색..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {(['all', 'solo', 'team'] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex h-8 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal transition-colors ${
                  filter === f
                    ? 'bg-primary/20 text-primary'
                    : 'bg-white/5 text-zinc-300 hover:bg-primary/20'
                }`}
              >
                {f === 'all' ? '전체' : f === 'solo' ? '개인' : '팀'}
              </button>
            ))}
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
                className="flex flex-col gap-4 rounded-xl border border-white/10 p-5 bg-white/[.02] hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl text-primary">person</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="font-bold text-lg text-white">{participant.name}</p>
                    {participant.looking_for_team ? (
                      <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-base">person_search</span>
                        <p className="text-sm font-medium">팀원 찾는 중</p>
                      </div>
                    ) : participant.team_name ? (
                      <p className="text-sm text-zinc-400">{participant.team_name}</p>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-block whitespace-nowrap rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold leading-5 text-primary">
                    {roleLabels[participant.role] || participant.role}
                  </span>
                  {participant.team_size > 1 && (
                    <span className="inline-block whitespace-nowrap rounded-full bg-white/5 px-3 py-1 text-xs font-semibold leading-5 text-zinc-300">
                      {participant.team_size}명 팀
                    </span>
                  )}
                </div>

                {participant.tech_stack && participant.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {participant.tech_stack.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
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
        </div>
      </div>
    </SsgoiTransition>
  )
}
