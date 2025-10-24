// API 요청용 인터페이스들
export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
}

export interface OnboardingRequest {
  displayName: string;
  phone: string;
  educations?: EducationDto[];
  careers?: CareerDto[];
  resumeUrl?: string;
  resumeText?: string;
}

export interface EducationDto {
  school: string;
  major: string;
  degree: string;
  period: string;
}

export interface CareerDto {
  company: string;
  title: string;
  period: string;
  summary: string;
}

export interface ApiResponse {
  status?: string;
  error?: string;
}

// 로그인 API 호출
export const loginUser = async (credentials: LoginRequest): Promise<ApiResponse> => {
  try {
    const response = await fetch(`/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (response.ok) {
      return { status: 'OK' };
    } else {
      return { error: data.error || 'LOGIN_FAILED' };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { error: 'NETWORK_ERROR' };
  }
};

// 회원가입 API 호출
export const signupUser = async (userData: SignupRequest): Promise<ApiResponse> => {
  try {
    const response = await fetch(`/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (response.ok) {
      return { status: 'OK' };
    } else {
      return { error: data.error || 'SIGNUP_FAILED' };
    }
  } catch (error) {
    console.error('Signup error:', error);
    return { error: 'NETWORK_ERROR' };
  }
};

// ✅ Google OAuth (로그인 & 회원가입 통합)
export const googleOAuth = () => {
  window.location.href = `/oauth2/authorization/google`;
};

// 온보딩 정보 저장 (구글 회원가입 후 추가 정보 입력)
export const saveOnboarding = async (form: OnboardingRequest): Promise<ApiResponse> => {
  try {
    const response = await fetch(`/api/onboarding/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (response.ok) {
      return { status: 'OK' };
    } else {
      return { error: data.error || 'SAVE_FAILED' };
    }
  } catch (error) {
    console.error('Save onboarding error:', error);
    return { error: 'NETWORK_ERROR' };
  }
};

// 로그아웃 (세션 무효화)
export const logoutUser = async (): Promise<void> => {
  try {
    await fetch(`/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  } catch (error) {
    console.error('Logout error:', error);
  }
};


// (removed duplicate OnboardingRequest definition)