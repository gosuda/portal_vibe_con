import { useState } from 'react'

type FilterType = 'all' | 'solo' | 'team'

const mockParticipants = [
  {
    id: 1,
    name: '김철수',
    team: null,
    lookingForTeam: true,
    role: '개발자',
    skills: ['React', 'Node.js', 'PostgreSQL'],
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDi7lN1ajIkj8JMFFa5L7rv7b_HBDxQPZCsi3cH8ybA5iL3p0eodh7OGt1yGQz-ZcgaRiMCXGFVdyJ_-jPebIFW_7ewbKpaifPfQtvaxCWGCt4BxuZWJJR487kNqbaV65OK_tY3La69pEQ892U9xyWQTa52wV2yyuweZUld1eIQN8jaHljH5Fv6_CPqBCcq1YkcfDukVR-ujaay2sY7LVF6KgxAz5i2_Z4g232sIskccrG4TjeoPu9x2hNDhuOwtnX6WoRun9wmz-Ep',
  },
  {
    id: 2,
    name: '이수진',
    team: '혁신팀',
    teamSize: 4,
    lookingForTeam: false,
    role: '디자이너',
    skills: ['Figma', 'UI/UX', 'Webflow'],
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3ntEsk9PwwfiyfZtKPYWq2SyrYceprihWvSnU1Hr7u9rJ8p_jZkq8-EZAYvXcdU1YA__MLENdMCMGUrzH6-f1LeqSsDBTDFhFYDk8xD2Ia_LSSJ1w7RJ_f2p19oE6Pld5WpLv9uARjTqtKAitPJ9tkV557ee0D2P0tDXqKeNkaD1CD47PKfxxQgWKKMiPuzurBDO9totTcCZvPn_k7RjB5222sf3BZH5pgyh72alaeewMyrwPGwUsek9ia64buAs5PwY7ph-aIuKw',
  },
  {
    id: 3,
    name: '박민호',
    team: '코드 마법사',
    teamSize: 3,
    lookingForTeam: false,
    role: '개발자',
    skills: ['Python', 'Django', 'AWS'],
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0gUt2Goy8k1IaCnXwynG8xaW9kftEy5u4_sV2_xcUmXEfsPD-6VTBceDwMmnTlRtBH6OFY07M8l7EAmmoARQ27MW5rhIOzsKyLGvYtbmi8we5axfZdSVykIrkOOm10CU0zuhkB1NUO06OrjSkShsoG2XFq_HF6QueFmmyFz-cvI8g3pRHAAAWQ9r6BynyxTgPw4mUfqa6w8ZsSW87meic2e8rtcg1oS3fI94GTSeydGAw8il5UHqpuj-KMOaEVrPUjQF5-6Sl9Q-x',
  },
  {
    id: 4,
    name: '정영희',
    team: null,
    lookingForTeam: true,
    role: 'PM',
    skills: ['Agile', 'Jira', 'Roadmaps'],
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEHSM13Bl51N7iy3JRANapK1xp7mxb40hQzUBvKS4NcQ0t27XWgcRhC4zEwB2YsY_tWhBXVJ_YEDlvYndnuC5KIHWsf1VMsuRawDnQfm6T10Y7w1QZ3MYnfRlGTid6ni-X2S60OMhzA_R5iXdsVwujZUc9LY6aHDv69q_ZnwfPt10ibdKF7nC5oBYeVacuDyuNQCS7MFbbZ1l28Avlsx5bzXK4RF0LU8SatzKIePfSdWNNj05f97zaoARumxTRdJ9wfZJR4rmqDi21',
  },
  {
    id: 5,
    name: '최준혁',
    team: '혁신팀',
    teamSize: 4,
    lookingForTeam: false,
    role: '개발자',
    skills: ['Vue.js', 'GraphQL', 'Firebase'],
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0zMA1VFr6Enf-_AGrBN9TO553s7_fjzwDibQncg6ttI8wSWSEq5QRIFu3Q7-741lxVsEbbysderaEnHfRmfx7C4ZlybAc2-dduUHr6Se6FLQVD7wZuNMkO1z8eBFTBbXSVZXlcRC-Tw2YEKMvjBmuVlbZjzfrMBOPHEr1m55YgpJ1n28lM9t-EuE3j7ZEGeukkgdlnGIYYRIEGuGH1xXhlrtDKarAL3hzs_Jz9buDF5uhKubaPTXYuasxB32ToqYii-N6WJgcKgbH',
  },
  {
    id: 6,
    name: '한지은',
    team: null,
    lookingForTeam: true,
    role: '기타',
    skills: ['마케팅', '그로스 해킹'],
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL0lTJK0dj3-3QXOWhd0BQerqGZad3-LZSeWEpx_VMdRAJ7a85ejl2eJO62TxADVMJAt1_bngBC3c6tzVTg7kEx7qgqNe9G2Cl6Xw3ypRs1RUuJXi-hKLRUqnLuxBdjoXwIU43K2xNTCE-ixEtK_CrhDFdz7S0YzDFrZ6xTwdEsoZk4C8m9lI4PnHy_z2STaYgog7Maeq8ecWLCh3WjnFn6APJ1u5Ko9wTzvQzaN-tTXpWgMIlgKvID6uQ-I8DWxDcAwsbScDFSISY',
  },
]

export default function Participants() {
  const [filter, setFilter] = useState<FilterType>('all')
  const [search, setSearch] = useState('')

  const filteredParticipants = mockParticipants.filter((p) => {
    const matchesFilter =
      filter === 'all' || (filter === 'solo' && !p.team) || (filter === 'team' && p.team)
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.team && p.team.toLowerCase().includes(search.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const stats = {
    total: mockParticipants.length,
    teams: new Set(mockParticipants.filter((p) => p.team).map((p) => p.team)).size,
    seeking: mockParticipants.filter((p) => p.lookingForTeam).length,
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex max-w-5xl mx-auto flex-col gap-8">
        {/* Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-72 flex-col gap-2">
            <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-white">등록된 참가자</p>
            <p className="text-base font-normal leading-normal text-zinc-400">총 {stats.total}명</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
            <p className="text-base font-medium leading-normal text-zinc-300">총 참가자</p>
            <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats.total}명</p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
            <p className="text-base font-medium leading-normal text-zinc-300">구성된 팀</p>
            <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats.teams}팀</p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-white/10 bg-white/5">
            <p className="text-base font-medium leading-normal text-zinc-300">팀원 모집 중</p>
            <p className="tracking-light text-2xl font-bold leading-tight text-white">{stats.seeking}명</p>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center border-y border-white/10 py-4">
          {/* Search */}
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
            {/* Filter Chips */}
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

        {/* Participant Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredParticipants.map((participant) => (
            <div
              key={participant.id}
              className="flex flex-col gap-4 rounded-xl border border-white/10 p-5 bg-white/[.02] hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <img
                  className="h-14 w-14 rounded-full object-cover"
                  src={participant.avatar}
                  alt={participant.name}
                />
                <div className="flex flex-col">
                  <p className="font-bold text-lg text-white">{participant.name}</p>
                  {participant.lookingForTeam ? (
                    <div className="flex items-center gap-2 text-primary">
                      <span className="material-symbols-outlined text-base">person_search</span>
                      <p className="text-sm font-medium">팀원 찾는 중</p>
                    </div>
                  ) : (
                    <p className="text-sm text-zinc-400">{participant.team}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-block whitespace-nowrap rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold leading-5 text-primary">
                  {participant.role}
                </span>
                {participant.teamSize && (
                  <span className="inline-block whitespace-nowrap rounded-full bg-white/5 px-3 py-1 text-xs font-semibold leading-5 text-zinc-300">
                    {participant.teamSize}명 팀
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {participant.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center pt-8">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 text-primary text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 transition-colors">
            더 보기
          </button>
        </div>
      </div>
    </div>
  )
}
