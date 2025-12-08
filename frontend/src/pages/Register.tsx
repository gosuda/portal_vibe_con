import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SsgoiTransition } from '@ssgoi/react'
import { api, type ApplicationInput } from '../api/client'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type Step = 1 | 2 | 3 | 4

export default function Register() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState<ApplicationInput>({
    name: '',
    email: '',
    phone: '',
    organization: '',
    role: '',
    participation_type: 'solo',
    team_name: '',
    team_size: 1,
    looking_for_team: false,
    skill_level: 'beginner',
    tech_stack: [],
    used_portal: false,
    github_url: '',
    source: '',
    tshirt_size: 'M',
    dietary: '',
    agree_terms: false,
  })

  const stepTitles = {
    1: '개인 정보',
    2: '팀 정보',
    3: '경험',
    4: '추가 정보',
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData(prev => ({ ...prev, [name]: checked }))
    } else if (name === 'team_size') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleTechStackChange = (tech: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      tech_stack: checked
        ? [...prev.tech_stack, tech]
        : prev.tech_stack.filter(t => t !== tech)
    }))
  }

  const handleSubmit = async () => {
    if (!formData.agree_terms) {
      setError('이용약관에 동의해 주세요.')
      return
    }
    if (!formData.name || !formData.email || !formData.phone || !formData.role) {
      setError('필수 항목을 모두 입력해 주세요.')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      await api.createApplication(formData)
      setSuccess(true)
      setTimeout(() => {
        navigate('/participants')
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : '신청에 실패했습니다.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-1 items-center justify-center py-20">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-green-400 mb-4">check_circle</span>
          <h2 className="text-2xl font-bold text-white mb-2">신청 완료!</h2>
          <p className="text-white/70">참가자 페이지로 이동합니다...</p>
        </div>
      </div>
    )
  }

  return (
    <SsgoiTransition id="/register">
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-10 sm:py-16">
        <div className="flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <p className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em] min-w-72">
              포탈 바이브콘 2025 참가 신청
            </p>
          </div>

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

        {error && (
          <div className="mx-4 mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-8 mt-6">
          {/* Step 1: Personal Info */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 cursor-pointer ${currentStep !== 1 ? 'opacity-50' : ''}`}
            onClick={() => currentStep !== 1 && setCurrentStep(1)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              1단계: 개인 정보
            </h2>
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">이름 <span className="text-red-400">*</span></p>
                  <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="이름을 입력하세요" />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">이메일 <span className="text-red-400">*</span></p>
                  <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="이메일 주소를 입력하세요" />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">전화번호 <span className="text-red-400">*</span></p>
                  <Input name="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="전화번호를 입력하세요" />
                </label>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">학교 / 회사</p>
                  <Input name="organization" value={formData.organization} onChange={handleInputChange} placeholder="소속을 입력하세요" />
                </label>
                <div className="md:col-span-2">
                  <div className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">역할 <span className="text-red-400">*</span></p>
                    <Select value={formData.role} onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="선택하세요" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="developer">개발자</SelectItem>
                        <SelectItem value="designer">디자이너</SelectItem>
                        <SelectItem value="pm">PM</SelectItem>
                        <SelectItem value="other">기타</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Team Info */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 cursor-pointer ${currentStep !== 2 ? 'opacity-50' : ''}`}
            onClick={() => currentStep !== 2 && setCurrentStep(2)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              2단계: 팀 정보
            </h2>
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <div className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">참가 유형</p>
                  <Select value={formData.participation_type} onValueChange={(value) => setFormData(prev => ({ ...prev, participation_type: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solo">개인</SelectItem>
                      <SelectItem value="team">팀</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">팀 이름 (선택)</p>
                  <Input name="team_name" value={formData.team_name} onChange={handleInputChange} placeholder="팀 이름을 입력하세요" />
                </label>
                <div className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">팀 인원</p>
                  <Select value={String(formData.team_size)} onValueChange={(value) => setFormData(prev => ({ ...prev, team_size: parseInt(value) }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1명</SelectItem>
                      <SelectItem value="2">2명</SelectItem>
                      <SelectItem value="3">3명</SelectItem>
                      <SelectItem value="4">4명</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-3 mt-6">
                  <input type="checkbox" name="looking_for_team" id="lookingForTeam" checked={formData.looking_for_team} onChange={handleInputChange} className="w-5 h-5 accent-primary" />
                  <label htmlFor="lookingForTeam" className="text-white">팀원을 찾고 있습니다</label>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Experience */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 cursor-pointer ${currentStep !== 3 ? 'opacity-50' : ''}`}
            onClick={() => currentStep !== 3 && setCurrentStep(3)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              3단계: 경험
            </h2>
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <div className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">스킬 레벨</p>
                  <Select value={formData.skill_level} onValueChange={(value) => setFormData(prev => ({ ...prev, skill_level: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">초급</SelectItem>
                      <SelectItem value="intermediate">중급</SelectItem>
                      <SelectItem value="advanced">고급</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">GitHub URL (선택)</p>
                  <Input name="github_url" value={formData.github_url} onChange={handleInputChange} placeholder="https://github.com/username" />
                </label>
                <div className="md:col-span-2">
                  <p className="text-white text-base font-medium leading-normal pb-2">기술 스택</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Vue', 'Angular', 'Node.js', 'Python', 'Go', 'Rust', 'TypeScript'].map((tech) => (
                      <label key={tech} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10">
                        <input type="checkbox" checked={formData.tech_stack.includes(tech)} onChange={(e) => handleTechStackChange(tech, e.target.checked)} className="w-4 h-4 accent-primary" />
                        <span className="text-white text-sm">{tech}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <input type="checkbox" name="used_portal" id="usedPortal" checked={formData.used_portal} onChange={handleInputChange} className="w-5 h-5 accent-primary" />
                  <label htmlFor="usedPortal" className="text-white">Portal을 사용해 본 적이 있습니다</label>
                </div>
              </div>
            )}
          </div>

          {/* Step 4: Additional */}
          <div
            className={`bg-white/5 rounded-xl p-4 sm:p-6 md:p-8 cursor-pointer ${currentStep !== 4 ? 'opacity-50' : ''}`}
            onClick={() => currentStep !== 4 && setCurrentStep(4)}
          >
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-2">
              4단계: 추가 정보
            </h2>
            {currentStep === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-4">
                <div className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">어떻게 알게 되셨나요?</p>
                  <Select value={formData.source} onValueChange={(value) => setFormData(prev => ({ ...prev, source: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="선택..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social">소셜 미디어</SelectItem>
                      <SelectItem value="friend">지인/동료</SelectItem>
                      <SelectItem value="search">검색 엔진</SelectItem>
                      <SelectItem value="other">기타</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-40 flex-1">
                  <p className="text-white text-base font-medium leading-normal pb-2">티셔츠 사이즈</p>
                  <Select value={formData.tshirt_size} onValueChange={(value) => setFormData(prev => ({ ...prev, tshirt_size: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="S">S</SelectItem>
                      <SelectItem value="M">M</SelectItem>
                      <SelectItem value="L">L</SelectItem>
                      <SelectItem value="XL">XL</SelectItem>
                      <SelectItem value="XXL">XXL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">식이 제한</p>
                    <Input name="dietary" value={formData.dietary} onChange={handleInputChange} placeholder="예: 채식, 비건, 글루텐프리" />
                  </label>
                </div>
                <div className="md:col-span-2 flex items-center gap-3 mt-2">
                  <input type="checkbox" name="agree_terms" id="terms" checked={formData.agree_terms} onChange={handleInputChange} className="w-5 h-5 accent-primary" />
                  <label htmlFor="terms" className="text-white">이용약관 및 행동 강령에 동의합니다 <span className="text-red-400">*</span></label>
                </div>
              </div>
            )}
          </div>
        </div>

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
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 font-bold text-white bg-primary h-14 px-8 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <span>{isSubmitting ? '제출 중...' : '신청서 제출'}</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          )}
        </div>
        </div>
      </div>
    </SsgoiTransition>
  )
}
