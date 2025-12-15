import { SsgoiTransition } from '@ssgoi/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function CountdownDigit({ value, label }: { value: number; label: string }) {
  const [displayValue, setDisplayValue] = useState(value)
  const [prevValue, setPrevValue] = useState(value)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (value !== displayValue) {
      setPrevValue(displayValue)
      setIsAnimating(true)

      const timeout = setTimeout(() => {
        setDisplayValue(value)
        setIsAnimating(false)
      }, 300)

      return () => clearTimeout(timeout)
    }
  }, [value, displayValue])

  const formattedValue = String(value).padStart(2, '0')
  const formattedPrevValue = String(prevValue).padStart(2, '0')

  return (
    <div className="flex grow basis-0 flex-col items-stretch gap-1 sm:gap-2">
      <div className="flex h-12 sm:h-16 grow items-center justify-center rounded-lg px-2 sm:px-3 bg-white/5 overflow-hidden relative">
        <div className="relative h-full w-full flex items-center justify-center">
          {/* 이전 숫자 (아래로 내려가며 사라짐) */}
          {isAnimating && (
            <p className="text-white text-lg sm:text-2xl font-bold leading-tight tracking-[-0.015em] absolute animate-slide-down">
              {formattedPrevValue}
            </p>
          )}
          {/* 새 숫자 (위에서 내려와서 가운데에 멈춤) */}
          <p
            className={`text-white text-lg sm:text-2xl font-bold leading-tight tracking-[-0.015em] absolute ${
              isAnimating ? 'animate-slide-in' : ''
            }`}
          >
            {isAnimating ? formattedValue : String(displayValue).padStart(2, '0')}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <p className="text-white/70 text-xs sm:text-sm font-normal leading-normal">{label}</p>
      </div>
    </div>
  )
}

function useCountdown(targetDate: Date) {
  const calculateTimeLeft = () => {
    const now = new Date()
    const difference = targetDate.getTime() - now.getTime()

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return timeLeft
}

export default function Landing() {
  // 2025년 12월 26일 00:00 (한국 시간)
  const targetDate = new Date('2025-12-26T00:00:00+09:00')
  const { days, hours, minutes, seconds } = useCountdown(targetDate)

  return (
    <SsgoiTransition id="/">
      <div className="flex flex-1 justify-center py-5 overflow-x-hidden">
        <div className="flex flex-col max-w-[960px] flex-1 w-full px-4 sm:px-8 md:px-12 lg:px-0">
          {/* Hero Section */}
          <div
            className="min-h-[480px] sm:min-h-[560px] flex flex-col gap-6 sm:gap-8 bg-cover bg-center bg-no-repeat rounded-lg items-center justify-center p-4 my-4 sm:my-8"
            style={{
              backgroundImage: `linear-gradient(rgba(28, 16, 34, 0.8) 0%, rgba(28, 16, 34, 0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDTtgq5nqzCBVuZECzFlLl7T6wUWdWj_kK9nFKcs8wEZob2i0Z0ucseF9GbNjX_smmKrTgYbUahxPmpmdibR-s-hX8HYSlpYuvisS_DPa-HKvJNl_T6JhP807TLicIEmxfB2IPTr3bWGj-tFwbHnw6z51ya7fh_iWMummD4qYotOqKv7kmM1WTADPSGOrcceDrgMYKSdDKtJz-_vsB60gewadVkHw-MAIL8zKNd3FMf-ovrHgZlo2OZp7o5S9Q-60EeTz5WliTcLqFi")`,
            }}
          >
            <div className="flex flex-col gap-3 sm:gap-4 text-center items-center px-2">
              <h1 className="text-white text-3xl sm:text-5xl font-black leading-tight tracking-[-0.033em] md:text-6xl break-words">
                PORTAL VIBECON 2025
              </h1>
              <h2 className="text-white/80 text-sm sm:text-base font-normal leading-normal md:text-lg max-w-lg">
                서버 없이 앱을 만들고, 세상과 공유하세요. 바이브 코딩의 시작!
              </h2>
              <p className="text-primary font-bold text-base sm:text-lg mt-2">2025년 12월 12-26일</p>
            </div>

            {/* Countdown */}
            <div className="w-full max-w-md px-2">
              <div className="flex gap-2 sm:gap-4 py-4 sm:py-6">
                <CountdownDigit value={days} label="일" />
                <CountdownDigit value={hours} label="시간" />
                <CountdownDigit value={minutes} label="분" />
                <CountdownDigit value={seconds} label="초" />
              </div>
            </div>

            <Link
              to="/register"
              className="flex min-w-[84px] max-w-[280px] sm:max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 sm:h-12 px-4 sm:px-5 bg-primary text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
            >
              지금 등록하기
            </Link>
          </div>

          {/* Introduction Section */}
          <div className="py-8 sm:py-12 text-center">
            <h2 className="text-white text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">
              Portal이란?
            </h2>
            <p className="text-white/70 text-sm sm:text-base font-normal leading-normal pb-3 pt-1 px-2 max-w-3xl mx-auto">
              Portal은 개발자가 서버 관리 없이 애플리케이션을 만들고 배포할 수 있게 해주는 혁신적인 기술입니다. P2P
              릴레이와 종단간 암호화 기능을 제공합니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 p-2 sm:p-4 max-w-2xl mx-auto mt-4">
              {[
                { icon: 'share', label: '릴레이' },
                { icon: 'lock', label: '암호화' },
                { icon: 'cloud_off', label: '서버리스' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-white/5 p-4 items-center justify-center"
                >
                  <span className="material-symbols-outlined text-primary text-2xl">{item.icon}</span>
                  <h3 className="text-white text-base font-bold leading-tight">{item.label}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Key Stats Section */}
          <div className="grid grid-cols-3 gap-2 sm:gap-6 py-8 sm:py-12">
            {[
              { value: '48', label: '시간' },
              { value: '무료', label: '참가비' },
              { value: '🍗🍔', label: '뿌링클, 싸이버거' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center p-3 sm:p-6 rounded-lg bg-white/5 border border-white/10"
              >
                <p className="text-primary text-2xl sm:text-5xl font-bold">{stat.value}</p>
                <p className="text-white/80 mt-1 sm:mt-2 text-xs sm:text-base text-center">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Features Section */}
          <div className="py-8 sm:py-12">
            <h2 className="text-white text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.015em] text-center pb-6 sm:pb-8">
              왜 Portal로 개발해야 할까요?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  icon: 'dns',
                  title: '서버 불필요',
                  desc: '브라우저에서 직접 실행되는 탈중앙화 앱을 배포하여 복잡성과 비용을 줄이세요.',
                },
                {
                  icon: 'enhanced_encryption',
                  title: '종단간 암호화',
                  desc: '모든 데이터가 기본적으로 종단간 암호화되어 사용자 프라이버시와 데이터 보안을 보장합니다.',
                },
                {
                  icon: 'rocket_launch',
                  title: '즉시 배포',
                  desc: '단 하나의 명령으로 전 세계와 작품을 공유하세요. 복잡한 파이프라인이 필요 없습니다.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="flex flex-col gap-3 sm:gap-4 p-4 sm:p-6 rounded-lg bg-white/5 border border-white/10"
                >
                  <span className="material-symbols-outlined text-primary text-3xl sm:text-4xl">{feature.icon}</span>
                  <h3 className="text-white text-lg sm:text-xl font-bold">{feature.title}</h3>
                  <p className="text-white/70 text-sm sm:text-base">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Section */}
          <div className="py-8 sm:py-12">
            <h2 className="text-white text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">일정</h2>
            <div className="relative flex flex-col md:flex-row justify-between items-center w-full px-2 sm:px-4">
              <div className="absolute top-1/2 sm:top-3 left-0 h-0.5 w-full bg-primary/30 transform -translate-y-1/2 hidden md:block"></div>
              <div className="absolute top-0 left-1/2 w-0.5 h-full bg-primary/30 transform -translate-x-1/2 md:hidden"></div>
              {[
                { title: '개회식', date: '12월 12일 오후 6시' },
                { title: '바이브 기간', date: '12월 12-26일' },
                { title: '심사', date: '12월 26일 오후 2시' },
                { title: '폐회식', date: '12월 26일 오후 6시' },
              ].map((event, idx) => (
                <div
                  key={event.title}
                  className={`flex flex-col items-center z-10 w-full md:w-auto ${idx < 3 ? 'mb-6 md:mb-0' : ''}`}
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary border-4 border-background-dark flex items-center justify-center"></div>
                  <p className="text-white mt-2 font-bold text-sm sm:text-base">{event.title}</p>
                  <p className="text-white/70 text-xs sm:text-sm">{event.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sponsors Section - 후원사 확정 후 주석 해제
          <div className="py-8 sm:py-12">
            <h2 className="text-white text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">후원사</h2>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-12 opacity-60">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-6 sm:h-8 w-16 sm:w-20 bg-white/20 rounded"></div>
              ))}
            </div>
          </div>
          */}

          {/* FAQ Section */}
          <div className="py-8 sm:py-12 max-w-3xl mx-auto w-full">
            <h2 className="text-white text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">자주 묻는 질문</h2>
            <div className="space-y-3 sm:space-y-4">
              {[
                {
                  q: '누가 참가할 수 있나요?',
                  a: '누구나 환영합니다! 학생, 전문 개발자, 서버리스 기술에 관심 있는 분 모두 참가할 수 있습니다.',
                },
                {
                  q: '무엇을 만들 수 있나요?',
                  a: 'Portal 기술 스택을 사용하여 상상하는 모든 것을 만들 수 있습니다. 웹 앱, 게임, 생산성 도구 또는 완전히 새로운 것이 될 수 있습니다.',
                },
                {
                  q: '프로젝트 심사 기준은 무엇인가요?',
                  a: '기술 혁신성, 사용자 경험, 실용성, Portal의 고유 기능 활용도를 기준으로 심사합니다.',
                },
              ].map((faq) => (
                <details key={faq.q} className="group bg-white/5 p-3 sm:p-4 rounded-lg cursor-pointer">
                  <summary className="flex justify-between items-center font-bold text-sm sm:text-lg list-none gap-2">
                    <span className="flex-1">{faq.q}</span>
                    <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 shrink-0">
                      expand_more
                    </span>
                  </summary>
                  <p className="text-white/70 mt-3 sm:mt-4 text-sm sm:text-base">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="py-8 sm:py-12 mt-6 sm:mt-8 border-t border-white/10">
            <div className="flex flex-col items-center gap-4 sm:gap-8 text-center">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  className="text-white/70 hover:text-primary transition-colors text-sm"
                  href="https://github.com/gosuda/portal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  className="text-white/70 hover:text-primary transition-colors text-sm"
                  href="https://open.kakao.com/o/gd5mx3E"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  카카오톡
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
                <a className="text-white/50 hover:text-white transition-colors" href="#">
                  행동 강령
                </a>
                <a className="text-white/50 hover:text-white transition-colors" href="#">
                  문의하기
                </a>
              </div>
              <p className="text-white/50 text-xs sm:text-sm">© 2025 Portal Corp. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </div>
    </SsgoiTransition>
  )
}
