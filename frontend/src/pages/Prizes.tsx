import { SsgoiTransition } from '@ssgoi/react'

const prizes = [
  { title: 'Grand Prize', prize: '뿌링클 치킨 5마리', extra: '+ 고수다 멤버 초대', highlight: true },
  { title: '2nd Place', prize: '싸이버거 10개' },
  { title: '3rd Place', prize: '싸이버거 5개' },
  { title: 'Best Use of Portal', prize: '싸이버거 3개' },
  { title: 'Best Design', prize: '뿌링클 치킨 1마리' },
  { title: 'Most Creative', prize: '뿌링클 치킨 1마리' },
]

const criteria = [
  { name: '혁신성 & 창의성', percent: 25, color: 'bg-primary' },
  { name: '기술 구현', percent: 25, color: 'bg-primary' },
  { name: 'Portal 기능 활용', percent: 20, color: 'bg-[#FFD700]' },
  { name: '디자인 & UX', percent: 15, color: 'bg-[#FFD700]' },
  { name: '발표', percent: 15, color: 'bg-[#FFD700]' },
]

const judges = [
  { name: '김영수', role: '수석 엔지니어', company: '퀀텀리프' },
  { name: '이지현', role: '리드 UX 디자이너', company: '픽셀퍼펙트' },
  { name: '박준호', role: '벤처 캐피탈리스트', company: '이노베이트 벤처스' },
  { name: '정민지', role: 'AI 연구원', company: '코그니션 랩스' },
  { name: '최성훈', role: '프로덕트 매니저', company: '시너지 시스템즈' },
  { name: '한소영', role: 'CTO', company: '퓨처테크' },
]

export default function Prizes() {
  return (
    <SsgoiTransition id="/prizes">
      <div className="flex flex-1 justify-center py-5">
        <div className="flex w-full max-w-5xl flex-col px-4">
          <main className="flex flex-col gap-12 sm:gap-16 mt-12 sm:mt-16">
          {/* Header */}
          <div className="flex flex-wrap justify-between gap-3 px-4">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">
                상품 & 심사
              </p>
              <p className="text-white/70 text-base font-normal leading-normal">
                상품을 확인하고, 심사 기준을 이해하며, 전문 심사위원을 만나보세요.
              </p>
            </div>
          </div>

          {/* Prizes Section */}
          <section className="flex flex-col gap-4">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">상품</h2>
            <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3">
              {prizes.map((prize) => (
                <div
                  key={prize.title}
                  className={`flex flex-1 flex-col gap-4 rounded-xl border p-6 transition-transform hover:scale-[1.02] ${
                    prize.highlight
                      ? 'border-[#FFD700]/50 bg-linear-to-br from-[#2c230c] to-[#1c1808] ring-2 ring-[#FFD700]/30'
                      : prize.title.includes('2nd') || prize.title.includes('3rd')
                        ? 'border-primary/50 bg-[#1c1022]'
                        : 'border-white/20 bg-[#1a1a1a]'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-lg font-bold ${prize.highlight ? 'text-[#FFD700]' : prize.title.includes('2nd') || prize.title.includes('3rd') ? 'text-primary' : 'text-white'}`}
                      >
                        {prize.title}
                      </h3>
                      {prize.highlight && (
                        <p className="text-xs font-medium rounded-full bg-[#FFD700]/20 text-[#FFD700] px-3 py-1">
                          최고 영예
                        </p>
                      )}
                    </div>
                    <p className="text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">
                      {prize.prize}
                    </p>
                  </div>
                  {prize.extra && <p className="text-white/80 text-base font-bold">{prize.extra}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* Judging Criteria */}
          <section className="flex flex-col gap-4">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              심사 기준
            </h2>
            <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-2">
              {criteria.map((c) => (
                <div key={c.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-white/90 text-base font-semibold">{c.name}</h4>
                    <span className={`font-bold text-lg ${c.color === 'bg-primary' ? 'text-primary' : 'text-[#FFD700]'}`}>
                      {c.percent}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white/10">
                    <div className={`h-2.5 rounded-full ${c.color}`} style={{ width: `${c.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Judges */}
          <section className="flex flex-col gap-4">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              심사위원 소개
            </h2>
            <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
              {judges.map((judge) => (
                <div
                  key={judge.name}
                  className="flex flex-col items-center gap-4 rounded-xl border border-white/20 bg-white/5 p-6 text-center transition-colors hover:bg-white/10"
                >
                  <div className="size-24 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-5xl text-white/50">person</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-lg font-bold text-white">{judge.name}</p>
                    <p className="text-sm text-white/70">{judge.role}</p>
                    <p className="text-sm font-semibold text-primary">{judge.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          </main>
        </div>
      </div>
    </SsgoiTransition>
  )
}
