import { useState } from 'react'

type Step = 1 | 2 | 3 | 4

export default function Register() {
  const [currentStep, setCurrentStep] = useState<Step>(1)

  const stepTitles = {
    1: '개인 정보',
    2: '팀 정보',
    3: '경험',
    4: '추가 정보',
  }

  return (
    <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-10 sm:py-16">
      <div className="flex flex-col max-w-[960px] flex-1">
        {/* Page Heading */}
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em] min-w-72">
            Portal Hackathon 2025 참가 신청
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex flex-col gap-3 p-4 mt-4">
          <div className="flex gap-6 justify-between">
            <p className="text-white text-base font-medium leading-normal">
              4단계 중 {currentStep}단계: {stepTitles[currentStep]}
            </p>
            <p className="text-white text-sm font-normal leading-normal">{currentStep * 25}%</p>
          </div>
          <div className="rounded bg-[#4c3b54]">
            <div
              className="h-2 rounded bg-primary transition-all duration-300"
              style={{ width: `${currentStep * 25}%` }}
            ></div>
          </div>
        </div>

        <div className="flex flex-col gap-8 mt-6">
          {/* Step 1: Personal Info */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 ${currentStep !== 1 ? 'opacity-50' : ''}`}
            onClick={() => setCurrentStep(1)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              1단계: 개인 정보
            </h2>
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">이름</p>
                  <input
                    className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                    placeholder="이름을 입력하세요"
                  />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">이메일</p>
                  <input
                    type="email"
                    className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                    placeholder="이메일 주소를 입력하세요"
                  />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">전화번호</p>
                  <input
                    type="tel"
                    className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                    placeholder="전화번호를 입력하세요"
                  />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">학교 / 회사</p>
                  <input
                    className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                    placeholder="소속을 입력하세요"
                  />
                </label>
                <div className="md:col-span-2">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">역할</p>
                    <input
                      className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                      placeholder="예: 학생, 소프트웨어 엔지니어, 디자이너"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Team Info */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 ${currentStep !== 2 ? 'opacity-50' : ''}`}
            onClick={() => setCurrentStep(2)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              2단계: 팀 정보
            </h2>
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">참가 유형</p>
                  <select className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 px-4 text-base">
                    <option value="solo">개인</option>
                    <option value="team">팀</option>
                  </select>
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">팀 이름 (선택)</p>
                  <input
                    className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                    placeholder="팀 이름을 입력하세요"
                  />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">팀 인원</p>
                  <select className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 px-4 text-base">
                    <option value="1">1명</option>
                    <option value="2">2명</option>
                    <option value="3">3명</option>
                    <option value="4">4명</option>
                  </select>
                </label>
                <div className="flex items-center gap-3 mt-6">
                  <input type="checkbox" id="lookingForTeam" className="w-5 h-5 accent-primary" />
                  <label htmlFor="lookingForTeam" className="text-white">
                    팀원을 찾고 있습니다
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Experience */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 ${currentStep !== 3 ? 'opacity-50' : ''}`}
            onClick={() => setCurrentStep(3)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              3단계: 경험
            </h2>
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">스킬 레벨</p>
                  <select className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 px-4 text-base">
                    <option value="beginner">초급</option>
                    <option value="intermediate">중급</option>
                    <option value="advanced">고급</option>
                  </select>
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">GitHub URL (선택)</p>
                  <input
                    className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                    placeholder="https://github.com/username"
                  />
                </label>
                <div className="md:col-span-2">
                  <p className="text-white text-base font-medium leading-normal pb-2">기술 스택</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Vue', 'Angular', 'Node.js', 'Python', 'Go', 'Rust', 'TypeScript'].map((tech) => (
                      <label
                        key={tech}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10"
                      >
                        <input type="checkbox" className="w-4 h-4 accent-primary" />
                        <span className="text-white text-sm">{tech}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <input type="checkbox" id="usedPortal" className="w-5 h-5 accent-primary" />
                  <label htmlFor="usedPortal" className="text-white">
                    Portal을 사용해 본 적이 있습니다
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Step 4: Additional */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 ${currentStep !== 4 ? 'opacity-50' : ''}`}
            onClick={() => setCurrentStep(4)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              4단계: 추가 정보
            </h2>
            {currentStep === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">어떻게 알게 되셨나요?</p>
                  <select className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 px-4 text-base">
                    <option value="">선택...</option>
                    <option value="social">소셜 미디어</option>
                    <option value="friend">지인/동료</option>
                    <option value="search">검색 엔진</option>
                    <option value="other">기타</option>
                  </select>
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">티셔츠 사이즈</p>
                  <select className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 px-4 text-base">
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                  </select>
                </label>
                <div className="md:col-span-2">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">식이 제한</p>
                    <input
                      className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#4c3b54] bg-[#231b27] h-14 placeholder:text-[#b09cba] p-4 text-base"
                      placeholder="예: 채식, 비건, 글루텐프리"
                    />
                  </label>
                </div>
                <div className="md:col-span-2 flex items-center gap-3 mt-2">
                  <input type="checkbox" id="terms" className="w-5 h-5 accent-primary" />
                  <label htmlFor="terms" className="text-white">
                    이용약관 및 행동 강령에 동의합니다
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between p-4 mt-8">
          <button
            onClick={() => setCurrentStep((prev) => (prev > 1 ? ((prev - 1) as Step) : prev))}
            className={`flex items-center justify-center gap-2 font-bold text-white bg-white/10 h-14 px-8 rounded-lg hover:bg-white/20 transition-colors ${currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={currentStep === 1}
          >
            <span className="material-symbols-outlined">arrow_back</span>
            <span>이전</span>
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep((prev) => (prev < 4 ? ((prev + 1) as Step) : prev))}
              className="flex items-center justify-center gap-2 font-bold text-white bg-primary h-14 px-8 rounded-lg hover:bg-primary/90 transition-colors"
            >
              <span>다음</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          ) : (
            <button className="flex items-center justify-center gap-2 font-bold text-white bg-primary h-14 px-8 rounded-lg hover:bg-primary/90 transition-colors">
              <span>신청서 제출</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
