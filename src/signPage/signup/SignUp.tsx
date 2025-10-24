import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupUser, googleOAuth } from '../../services/authService';

const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      const result = await signupUser({ email, password });
      
      if (result.status === 'OK') {
        setSuccess(true);
        setTimeout(() => {
          navigate('/signinfo');
        }, 2000);
      } else {
        setError(getErrorMessage(result.error));
      }
    } catch (error) {
      setError('회원가입 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    googleOAuth();
  };

  const getErrorMessage = (error?: string): string => {
    switch (error) {
      case 'DUPLICATE_OR_CONSTRAINT_VIOLATION':
        return '이미 존재하는 이메일입니다.';
      case 'INVALID_REQUEST':
        return '입력 정보를 확인해주세요.';
      case 'NETWORK_ERROR':
        return '네트워크 오류가 발생했습니다.';
      default:
        return '회원가입에 실패했습니다.';
    }
  };

  return (
    <div className="flex min-h-[80vh] bg-background-light dark:bg-background-dark font-display text-text-primary dark:text-white items-center justify-center p-4">
      <div className="flex flex-col items-center w-full max-w-sm space-y-6">
        <img src="/HIREHUB_LOGO.PNG" alt="HireHub Logo" className="h-10" />
        <h1 className="text-text-primary dark:text-white text-2xl font-bold leading-tight text-center px-4 pb-6">회원가입</h1>
        {error && (
          <div className="w-full p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="w-full p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            회원가입이 완료되었습니다. 추가 정보 입력 페이지로 이동합니다...
          </div>
        )}
        <form onSubmit={handleSignup} className="w-full space-y-4">
          <div className="flex flex-col">
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-text-primary dark:text-white text-base font-medium leading-normal pb-2">이메일</p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일을 입력하세요"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-0 border border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#4c739a] dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal"
                required
              />
            </label>
          </div>
          <div className="flex flex-col">
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-text-primary dark:text-white text-base font-medium leading-normal pb-2">비밀번호</p>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호를 입력하세요"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-0 border border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#4c739a] dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal"
                required
              />
            </label>
          </div>
          <div className="flex px-0 py-3 w-full">
            <button
              type="submit"
              disabled={isLoading || success}
              className="bg-blue-500 flex min-w-[84px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-5 flex-1 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="truncate">{isLoading ? '회원가입 중...' : '회원가입'}</span>
            </button>
          </div>
          <div className="flex items-center px-4 py-6">
            <hr className="flex-grow border-t border-gray-300 dark:border-gray-600" />
            <span className="mx-4 text-sm text-gray-500 dark:text-gray-400">또는</span>
            <hr className="flex-grow border-t border-gray-300 dark:border-gray-600" />
          </div>
          <div className="flex px-0 py-3 w-full">
            <button
              type="button"
              onClick={handleGoogleSignup}
              className="flex w-full items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark h-14 px-5 text-gray-800 dark:text-white font-medium text-lg shadow-md"
            >
              <img
                alt="Google logo"
                className="w-7 h-7 mr-3"
                src="/google_logo_icon_169090.png"
              />
              <span>Google</span>
            </button>
          </div>
          <div className="text-center">
            <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal">
              이미 계정이 있으신가요?{' '}
              <Link to="/login" className="font-medium text-primary hover:underline text-blue-600">
                로그인
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;