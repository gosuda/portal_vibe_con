import { useState } from 'react'
import { SsgoiTransition } from '@ssgoi/react'

type Day = 1 | 2 | 3

const scheduleData = {
  1: [
    { time: '오후 6:00', title: '체크인 & 네트워킹', icon: 'how_to_reg' },
    { time: '오후 7:00', title: '개회식', icon: 'campaign' },
    { time: '오후 7:30', title: 'Portal 워크샵 & 데모', icon: 'laptop_mac' },
    { time: '오후 8:30', title: '팀 구성', icon: 'groups' },
    { time: '오후 9:00', title: '바이브 시작!', icon: 'rocket_launch' },
  ],
  2: [
    { time: '오전 9:00', title: '아침 식사', icon: 'restaurant' },
    { time: '오전 10:00', title: '멘토 세션', icon: 'psychology' },
    { time: '오후 12:00', title: '점심 식사', icon: 'lunch_dining' },
    { time: '오후 2:00', title: '워크샵: Portal 심화', icon: 'school' },
    { time: '오후 6:00', title: '저녁 식사', icon: 'dinner_dining' },
    { time: '오후 8:00', title: '미니 게임 & 이벤트', icon: 'sports_esports' },
  ],
  3: [
    { time: '오전 9:00', title: '아침 식사', icon: 'restaurant' },
    { time: '오전 11:00', title: '코드 프리즈', icon: 'code_off' },
    { time: '오후 12:00', title: '점심 식사', icon: 'lunch_dining' },
    { time: '오후 2:00', title: '프로젝트 발표', icon: 'present_to_all' },
    { time: '오후 4:00', title: '심사', icon: 'gavel' },
    { time: '오후 6:00', title: '시상식 & 폐회식', icon: 'emoji_events' },
  ],
}

const dayLabels = {
  1: '1일차 (금)',
  2: '2일차 (토)',
  3: '3일차 (일)',
}

export default function Schedule() {
  const [activeDay, setActiveDay] = useState<Day>(1)

  return (
    <SsgoiTransition id="/schedule">
      <div className="flex-1 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-10">
        <div className="flex flex-col max-w-[960px] flex-1 mx-auto">
        {/* Page Heading */}
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">행사 일정</h1>
        </div>

        {/* Tabs */}
        <div className="pb-3 sticky top-16 bg-background-dark z-10">
          <div className="flex border-b border-white/20 px-4 gap-8">
            {([1, 2, 3] as Day[]).map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 transition-colors ${
                  activeDay === day
                    ? 'border-b-primary text-white'
                    : 'border-b-transparent text-slate-400 hover:text-white'
                }`}
              >
                <p className="text-sm font-bold leading-normal tracking-[0.015em]">{dayLabels[day]}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-8">
          <div className="grid grid-cols-[auto_1fr] gap-x-4 px-4">
            {scheduleData[activeDay].map((event, idx) => (
              <div key={event.title} className="contents">
                {/* Timeline Icon */}
                <div className="flex flex-col items-center gap-1.5 pt-3 relative">
                  {idx < scheduleData[activeDay].length - 1 && (
                    <div className="w-px h-full absolute top-10 left-1/2 -translate-x-1/2 bg-gradient-to-b from-primary to-purple-500"></div>
                  )}
                  <div className="bg-primary/20 text-primary p-2 rounded-full z-10">
                    <span className="material-symbols-outlined">{event.icon}</span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="flex flex-1 flex-col pb-8 pt-2">
                  <p className="text-slate-400 text-sm font-normal leading-normal">{event.time}</p>
                  <p className="text-white text-lg font-medium leading-normal">{event.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="flex flex-col gap-6 px-5 py-10 text-center mt-16 border-t border-white/20">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a className="text-slate-400 text-base font-normal leading-normal min-w-40 hover:text-white" href="#">
              개인정보처리방침
            </a>
            <a className="text-slate-400 text-base font-normal leading-normal min-w-40 hover:text-white" href="#">
              이용약관
            </a>
            <a className="text-slate-400 text-base font-normal leading-normal min-w-40 hover:text-white" href="#">
              문의하기
            </a>
          </div>
          <p className="text-slate-400 text-base font-normal leading-normal">
            © 2025 Portal VibeCon. All rights reserved.
          </p>
        </footer>
        </div>
      </div>
    </SsgoiTransition>
  )
}
