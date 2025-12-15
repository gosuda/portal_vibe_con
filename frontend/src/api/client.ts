// Use environment variable if set, otherwise use current origin for production
// or empty string for development (vite proxy handles it)
const getApiBaseUrl = (): string => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }
  // In production (served from Go backend), use relative URLs
  // In development, vite proxy handles /api routes
  return ''
}

const API_BASE_URL = getApiBaseUrl()

export interface Application {
  id: number
  nickname: string
  email: string
  description: string
  portal_url: string
  status: string
  created_at: string
}

// 공개용 참가자 정보 (이메일 제외)
export interface ApplicationPublic {
  id: number
  nickname: string
  description: string
  portal_url: string
}

export interface ApplicationInput {
  nickname: string
  email: string
  password: string
  description: string
  portal_url: string
}

export interface ApplicationUpdateInput {
  nickname: string
  email: string
  password: string
  description: string
  portal_url: string
}

export interface ApplicationStats {
  total: number
  pending: number
  approved: number
  rejected: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  page_size: number
  total_pages: number
}

export interface ApplicationFilter {
  status?: string
  search?: string
  page?: number
  page_size?: number
}

// Admin interfaces
export interface ApplicationAdmin extends Application {
  admin_notes: string
  updated_at: string
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  async createApplication(input: ApplicationInput): Promise<Application> {
    const response = await fetch(`${this.baseUrl}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || '신청에 실패했습니다')
    }

    return response.json()
  }

  async getApplications(filter: ApplicationFilter = {}): Promise<PaginatedResponse<ApplicationPublic>> {
    const params = new URLSearchParams()
    if (filter.search) params.set('search', filter.search)
    if (filter.page) params.set('page', String(filter.page))
    if (filter.page_size) params.set('page_size', String(filter.page_size))

    const response = await fetch(`${this.baseUrl}/api/applications?${params}`)

    if (!response.ok) {
      throw new Error('참가자 목록을 불러오는데 실패했습니다')
    }

    return response.json()
  }

  async getStats(): Promise<ApplicationStats> {
    const response = await fetch(`${this.baseUrl}/api/applications/stats`)

    if (!response.ok) {
      throw new Error('통계를 불러오는데 실패했습니다')
    }

    return response.json()
  }

  async updateApplication(input: ApplicationUpdateInput): Promise<Application> {
    const response = await fetch(`${this.baseUrl}/api/applications`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })

    if (response.status === 401) {
      throw new Error('비밀번호가 올바르지 않습니다')
    }

    if (response.status === 404) {
      throw new Error('등록된 이메일을 찾을 수 없습니다')
    }

    if (response.status === 409) {
      throw new Error('이미 사용중인 닉네임입니다')
    }

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || '수정에 실패했습니다')
    }

    return response.json()
  }

  // Admin methods
  async adminGetApplications(
    password: string,
    filter: ApplicationFilter = {}
  ): Promise<PaginatedResponse<ApplicationAdmin>> {
    const params = new URLSearchParams()
    if (filter.status) params.set('status', filter.status)
    if (filter.search) params.set('search', filter.search)
    if (filter.page) params.set('page', String(filter.page))
    if (filter.page_size) params.set('page_size', String(filter.page_size))

    const response = await fetch(`${this.baseUrl}/api/admin/applications?${params}`, {
      headers: { 'X-Admin-Password': password },
    })

    if (response.status === 401) {
      throw new Error('비밀번호가 올바르지 않습니다')
    }

    if (!response.ok) {
      throw new Error('신청 목록을 불러오는데 실패했습니다')
    }

    return response.json()
  }

  async adminUpdateStatus(password: string, id: number, status: string, notes?: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/api/admin/applications/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Password': password,
      },
      body: JSON.stringify({ status, notes: notes || '' }),
    })

    if (response.status === 401) {
      throw new Error('비밀번호가 올바르지 않습니다')
    }

    if (!response.ok) {
      throw new Error('상태 변경에 실패했습니다')
    }
  }

  async adminExportCSV(password: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/api/admin/applications/export`, {
      headers: { 'X-Admin-Password': password },
    })

    if (response.status === 401) {
      throw new Error('비밀번호가 올바르지 않습니다')
    }

    if (!response.ok) {
      throw new Error('내보내기에 실패했습니다')
    }

    return response.text()
  }
}

export const api = new ApiClient(API_BASE_URL)
