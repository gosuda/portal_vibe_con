import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SsgoiTransition } from '@ssgoi/react'
import { api, type ApplicationInput } from '../api/client'
import { Input } from '@/components/ui/input'

export default function Register() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState<ApplicationInput>({
    nickname: '',
    email: '',
    password: '',
    description: '',
    portal_url: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.nickname || !formData.email || !formData.password) {
      setError('닉네임, 이메일, 비밀번호는 필수입니다.')
      return
    }

    if (formData.password.length < 4) {
      setError('비밀번호는 4자 이상이어야 합니다.')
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
      <SsgoiTransition id="/register">
        <div className="flex flex-1 items-center justify-center py-20">
          <div className="text-center">
            <span className="material-symbols-outlined text-6xl text-green-400 mb-4">check_circle</span>
            <h2 className="text-2xl font-bold text-white mb-2">신청 완료!</h2>
            <p className="text-white/70">참가자 페이지로 이동합니다...</p>
          </div>
        </div>
      </SsgoiTransition>
    )
  }

  return (
    <SsgoiTransition id="/register">
      <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-10 sm:py-16">
        <div className="flex flex-col max-w-[640px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">
              포탈 바이브콘 2025 참가 신청
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="mt-6">
            {error && (
              <div className="mx-4 mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
                {error}
              </div>
            )}

            <div className="bg-white/5 rounded-xl p-6 md:p-8">
              <div className="flex flex-col gap-6">
                <label className="flex flex-col">
                  <p className="text-white text-base font-medium leading-normal pb-2">
                    닉네임 <span className="text-red-400">*</span>
                  </p>
                  <Input
                    name="nickname"
                    value={formData.nickname}
                    onChange={handleInputChange}
                    placeholder="사용할 닉네임을 입력하세요"
                    required
                  />
                </label>

                <label className="flex flex-col">
                  <p className="text-white text-base font-medium leading-normal pb-2">
                    이메일 <span className="text-red-400">*</span>
                  </p>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="이메일 주소를 입력하세요"
                    required
                  />
                </label>

                <label className="flex flex-col">
                  <p className="text-white text-base font-medium leading-normal pb-2">
                    비밀번호 <span className="text-red-400">*</span>
                  </p>
                  <Input
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="비밀번호를 입력하세요 (4자 이상)"
                    required
                    minLength={4}
                  />
                  <p className="text-zinc-500 text-sm mt-2">정보 수정 시 필요합니다</p>
                </label>

                <label className="flex flex-col">
                  <p className="text-white text-base font-medium leading-normal pb-2">자기소개</p>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="간단한 자기소개를 입력하세요"
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </label>

                <label className="flex flex-col">
                  <p className="text-white text-base font-medium leading-normal pb-2">Portal URL</p>
                  <Input
                    name="portal_url"
                    value={formData.portal_url}
                    onChange={handleInputChange}
                    placeholder="https://your-project.portal.live"
                  />
                  <p className="text-zinc-500 text-sm mt-2">Portal로 배포한 프로젝트 URL을 입력하세요 (선택)</p>
                </label>
              </div>
            </div>

            <div className="flex justify-end p-4 mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 font-bold text-white bg-primary h-14 px-8 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <span>{isSubmitting ? '제출 중...' : '참가 신청하기'}</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </SsgoiTransition>
  )
}
