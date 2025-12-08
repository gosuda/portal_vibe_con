import { useState } from 'react'
import { SsgoiTransition } from '@ssgoi/react'

type Category = 'all' | 'general' | 'registration' | 'teams' | 'technical' | 'prizes'

const faqs = [
  {
    q: '포탈 바이브콘이란 무엇인가요?',
    a: '포탈 바이브콘은 개발자, 디자이너, 혁신가들이 모여 Portal 플랫폼을 사용하여 창의적인 프로젝트를 만드는 행사입니다.',
    category: 'general',
  },
  {
    q: '누가 참가할 수 있나요?',
    a: '기술, 디자인, 문제 해결에 열정이 있는 누구나 환영합니다! 학생, 전문가, 취미로 하시는 분 모두 참가 가능합니다.',
    category: 'registration',
  },
  {
    q: '팀이 필요한가요?',
    a: '최대 4명으로 구성된 팀으로 참가하거나 개인으로 참가할 수 있습니다. 팀을 찾는 분들을 위해 행사 초반에 팀 구성 시간이 있습니다.',
    category: 'teams',
  },
  {
    q: '무엇을 만들 수 있나요?',
    a: '해커톤 주제에 맞고 지정된 기술을 활용한다면 원하는 무엇이든 만들 수 있습니다. 창의적이고 혁신적으로 도전하세요!',
    category: 'technical',
  },
  {
    q: '참가비가 있나요?',
    a: '아니요, 포탈 바이브콘 참가는 완전 무료입니다. 워크샵, 멘토링, 식사, 기념품 등이 모두 제공됩니다.',
    category: 'registration',
  },
  {
    q: 'Portal 사용 경험이 필요한가요?',
    a: '사전 경험이 필요하지 않습니다. 워크샵과 멘토가 Portal 플랫폼 및 관련 기술 시작을 도와드립니다.',
    category: 'technical',
  },
  {
    q: '무엇을 가져가야 하나요?',
    a: '노트북, 충전기, 프로젝트에 필요한 하드웨어, 신분증을 지참해 주세요. 물병과 편안한 옷도 추천드립니다.',
    category: 'general',
  },
  {
    q: '식사가 제공되나요?',
    a: '네! 행사 기간 동안 식사, 간식, 음료가 제공되어 프로젝트에 집중할 수 있도록 도와드립니다.',
    category: 'general',
  },
  {
    q: '우승자는 어떻게 선정되나요?',
    a: '심사위원단이 기술적 난이도, 창의성, 디자인, 발표 등의 기준으로 프로젝트를 평가합니다. 자세한 심사 기준은 행사 시작 시 공유됩니다.',
    category: 'prizes',
  },
  {
    q: '행사 전에 작업을 시작해도 되나요?',
    a: '모든 코드와 디자인 작업은 포탈 바이브콘 기간 중에 이루어져야 합니다. 단, 아이디어 구상과 도구 및 플랫폼 숙지는 미리 하셔도 됩니다.',
    category: 'technical',
  },
]

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'general', label: '일반' },
  { key: 'registration', label: '등록' },
  { key: 'teams', label: '팀' },
  { key: 'technical', label: '기술' },
  { key: 'prizes', label: '상품' },
]

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    const matchesSearch =
      faq.q.toLowerCase().includes(search.toLowerCase()) || faq.a.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <SsgoiTransition id="/faq">
      <div className="px-4 sm:px-10 md:px-20 lg:px-40 flex flex-1 justify-center py-10 sm:py-16">
        <div className="flex flex-col max-w-[960px] flex-1 gap-6">
        {/* Page Heading */}
        <div className="flex flex-wrap justify-center text-center gap-3 p-4">
          <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">
            자주 묻는 질문
          </h1>
        </div>

        {/* Search */}
        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-white/5 shadow-inner">
              <div className="text-gray-400 flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="flex w-full min-w-0 flex-1 rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-transparent h-full placeholder:text-gray-400 px-4 pl-2 text-base"
                placeholder="질문 검색..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </label>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 sm:gap-3 p-3 flex-wrap justify-center">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal transition-colors ${
                activeCategory === cat.key
                  ? 'bg-primary text-white'
                  : 'bg-white/5 text-gray-200 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="flex flex-col p-4 gap-3">
          {filteredFaqs.map((faq) => (
            <details
              key={faq.q}
              className="flex flex-col rounded-lg border border-white/10 bg-background-dark px-4 py-2 group"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-2">
                <p className="text-white text-base font-medium leading-normal">{faq.q}</p>
                <div className="text-gray-300 group-open:rotate-180 transition-transform">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </summary>
              <p className="text-gray-400 text-sm font-normal leading-normal pb-2">{faq.a}</p>
            </details>
          ))}
        </div>

        {/* Contact */}
        <p className="text-gray-400 text-base font-normal leading-normal pb-3 pt-6 px-4 text-center">
          더 궁금한 점이 있으신가요?{' '}
          <a className="text-primary hover:underline" href="mailto:contact@portalvibecon.com">
            contact@portalvibecon.com
          </a>
          으로 문의해 주세요.
        </p>
        </div>
      </div>
    </SsgoiTransition>
  )
}
