import { Link } from 'react-router-dom'
import { SsgoiTransition } from '@ssgoi/react'

const features = [
  {
    icon: 'sync_alt',
    title: '커넥션 릴레이',
    desc: 'localhost 서버를 공개 URL로 즉시 공유하세요.',
  },
  {
    icon: 'lock',
    title: '종단간 암호화',
    desc: '터널을 통한 모든 트래픽은 보안을 위해 종단간 암호화됩니다.',
  },
  {
    icon: 'rocket_launch',
    title: '즉시 배포',
    desc: '포탈 바이브콘 중 복잡한 배포 파이프라인이 필요 없습니다.',
  },
  {
    icon: 'dns',
    title: '서버 불필요',
    desc: 'Portal이 공개 엔드포인트를 처리하므로 클라우드 서버 설정이 필요 없습니다.',
  },
]

const resources = [
  { icon: 'code', title: 'GitHub 저장소', href: 'https://github.com/gosuda/portal' },
  { icon: 'description', title: '문서', href: 'https://github.com/gosuda/portal' },
  { icon: 'folder_zip', title: '예제 프로젝트', href: 'https://github.com/gosuda/portal' },
  { icon: 'chat', title: '카카오톡 오픈채팅', href: 'https://open.kakao.com/o/gd5mx3E' },
]

export default function PortalGuide() {
  return (
    <SsgoiTransition id="/guide">
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5 overflow-x-hidden">
        <div className="flex flex-col max-w-[960px] flex-1 w-full min-w-0">
        {/* Hero Section */}
        <div className="flex flex-col gap-6 px-4 py-16 md:flex-row md:items-center">
          <div className="flex flex-col gap-6 md:min-w-[400px] md:justify-center">
            <div className="flex flex-col gap-2 text-left">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl">
                포탈 바이브콘 전에 Portal 배우기
              </h1>
              <h2 className="text-white/70 text-sm font-normal leading-normal md:text-base">
                Portal은 로컬 개발 환경에서 공개 URL로 보안 터널을 생성하여, 진행 중인 작업을 어디서든 누구와든 공유할 수 있게 합니다.
                포탈 바이브콘 데모와 협업에 완벽합니다.
              </h2>
            </div>
            <Link
              to="/register"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 md:h-12 md:px-5 bg-primary text-white text-sm font-bold md:text-base hover:bg-primary/90 transition-colors"
            >
              포탈 바이브콘 등록하기!
            </Link>
          </div>
          <div
            className="w-full aspect-video bg-cover bg-center bg-no-repeat rounded-lg md:min-w-[400px]"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDyGAc_85e3HPIpDsY3Fq4Tahlo8I0Ov-1zNbTD6jaNMBF_A59Joid-XhdI1NVdcBIb56CZT4OpiavgZcJ_v2sqWSSnjFNnqGnBst4i-XNGGJqKFNkQsk_qHSdhawF47M6c7ru-wrBQocH6EYlK4XJsF6RB0svuGKzHjbQMMxv1EhryEhrvrrDUGydjSG7Uhkz2Z_d2xCs2dPpJb0GqbETO2ylL10wLNL1bGH3JlK94oOnmBtv4qyf3Ybm68n8_tVscxRGI4cy_i8Ea")',
            }}
          ></div>
        </div>

        {/* Quick Start */}
        <div className="px-4 py-10">
          <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">빠른 시작</h2>
          <div className="grid grid-cols-[auto_1fr] gap-x-4">
            {[
              { icon: 'play_circle', title: '로컬 앱 시작', desc: '먼저, 로컬 머신에서 프로젝트를 실행하세요.' },
              { icon: 'terminal', title: '터널 명령 실행', desc: 'Portal CLI를 사용하여 보안 터널을 생성하세요. 이것이 공개 엔드포인트가 됩니다.' },
              { icon: 'link', title: '공개 URL 받기', desc: 'Portal이 즉시 공유할 수 있는 고유한 공개 URL을 출력합니다.' },
            ].map((step, idx) => (
              <div key={step.title} className="contents">
                <div className="flex flex-col items-center gap-1 pt-3">
                  {idx > 0 && <div className="w-[1.5px] bg-[#4c3b54] h-2"></div>}
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                  </div>
                  {idx < 2 && <div className="w-[1.5px] bg-[#4c3b54] h-2 grow"></div>}
                </div>
                <div className="flex flex-1 flex-col py-3">
                  <p className="text-white text-base font-medium leading-normal">{step.title}</p>
                  <p className="text-[#b09cba] text-base font-normal leading-normal">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Command Example */}
          <div className="mt-4 p-4 bg-[#231b27] rounded-lg border border-[#4c3b54] overflow-x-auto">
            <pre className="whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal">
              <code className="font-mono text-sm text-[#b09cba]">
                <span className="text-primary/70">$</span> portal http 3000
              </code>
            </pre>
            <pre className="whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal">
              <code className="font-mono text-sm text-white">
                &gt; Forwarding https://unique-name.portal.live -&gt; http://localhost:3000
              </code>
            </pre>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-10 px-4 py-10">
          <div className="flex flex-col gap-4">
            <h1 className="text-white text-3xl font-bold leading-tight md:text-4xl md:font-black max-w-[720px]">
              기능
            </h1>
            <p className="text-white/70 text-base font-normal leading-normal max-w-[720px]">
              Portal은 빠른 개발과 안전한 공유를 위한 기능들로 가득합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-1 gap-3 rounded-lg border border-[#4c3b54] bg-[#231b27] p-4 flex-col"
              >
                <div className="text-primary">
                  <span className="material-symbols-outlined text-2xl">{feature.icon}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-white text-base font-bold leading-tight">{feature.title}</h2>
                  <p className="text-[#b09cba] text-sm font-normal leading-normal">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Placeholder */}
        <div className="px-4 py-10">
          <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5 text-center">
            실제 동작 보기
          </h2>
          <div className="aspect-video w-full bg-[#231b27] border border-[#4c3b54] rounded-lg flex items-center justify-center">
            <div className="text-center">
              <span className="material-symbols-outlined text-white/50 text-6xl">play_circle</span>
              <p className="text-white/50 mt-2">비디오 튜토리얼 플레이스홀더</p>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="px-4 py-10">
          <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">리소스</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((resource) => (
              <a
                key={resource.title}
                className="flex items-center justify-between p-4 rounded-lg border border-[#4c3b54] bg-[#231b27] hover:bg-[#332839] transition-colors"
                href={resource.href}
              >
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">{resource.icon}</span>
                  <span className="text-white font-medium">{resource.title}</span>
                </div>
                <span className="material-symbols-outlined text-[#b09cba]">arrow_forward</span>
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="px-4 py-16 text-center">
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-white text-3xl font-bold">빌드할 준비 되셨나요?</h2>
            <p className="text-white/70 max-w-md">
              포탈 바이브콘에 참여하고 Portal로 멋진 프로젝트를 만들어보세요.
            </p>
            <Link
              to="/register"
              className="mt-4 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold hover:bg-primary/90 transition-colors"
            >
              포탈 바이브콘 등록하기!
            </Link>
          </div>
        </div>
        </div>
      </div>
    </SsgoiTransition>
  )
}
