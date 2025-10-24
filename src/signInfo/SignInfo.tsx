// SignInfo.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveOnboarding, type OnboardingRequest, type EducationDto } from '../services/authService';

const SignInfo: React.FC = () => {
  
  const [formData, setFormData] = useState({
    name: '',
    nickname: '',
    phone: '',
    birthdate: '',
    age: '',
    region: '',
    job: '',
    career: '',
    education: '',
    school: '',
    gender: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // 서울특별시 자치구 목록
  const seoulDistricts = [
    '강남구', '강동구', '강북구', '강서구', '관악구',
    '광진구', '구로구', '금천구', '노원구', '도봉구',
    '동대문구', '동작구', '마포구', '서대문구', '서초구',
    '성동구', '성북구', '송파구', '양천구', '영등포구',
    '용산구', '은평구', '종로구', '중구', '중랑구'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      // OnboardingRequest 타입에 맞춰 매핑
      const educations: EducationDto[] = [];
      if (formData.school || formData.education) {
        educations.push({
          school: formData.school || '',
          major: '',
          degree: formData.education || '',
          period: formData.birthdate ? `${formData.birthdate}` : ''
        });
      }

      const userInfo: OnboardingRequest = {
        displayName: formData.nickname || formData.name,
        phone: formData.phone,
        // optional fields
        educations: educations.length ? educations : undefined,
        // careers 정보가 구체적이지 않아 비워둠(필요하면 추가 매핑)
        careers: undefined,
        resumeUrl: undefined,
        resumeText: undefined
      };

      const result = await saveOnboarding(userInfo);

      if (result.status === 'OK') {
        setSuccess(true);
        // 성공 시 메인 페이지로 이동
        setTimeout(() => {
          navigate('/');
        }, 1200);
      } else {
        setError(result.error || '정보 저장에 실패했습니다.');
      }
    } catch (err) {
      console.error('정보 저장 에러:', err);
      setError('정보 저장 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">HIREHUB</h1>
      <hr className="max-w-md w-full border-t-2 border-gray-300 mb-6" />
      <h2 className="text-xl mb-6 font-bold">정보를 입력해주세요</h2>
      {error && (
        <div className="w-full max-w-md p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg mb-4">
          {error}
        </div>
      )}
      {success && (
        <div className="w-full max-w-md p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg mb-4">
          정보가 성공적으로 저장되었습니다. 메인 페이지로 이동합니다...
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            이름
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="mt-1 p-2 w-full border rounded-md"
            placeholder="이름을 입력하세요"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="nickname" className="block text-sm font-medium text-gray-700">
            닉네임
          </label>
          <input
            type="text"
            id="nickname"
            name="nickname"
            value={formData.nickname}
            onChange={handleInputChange}
            required
            className="mt-1 p-2 w-full border rounded-md"
            placeholder="닉네임을 입력하세요"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            전화번호
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="mt-1 p-2 w-full border rounded-md"
            placeholder="010-1234-5678"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="birthdate" className="block text-sm font-medium text-gray-700">
            생년월일
          </label>
          <input
            type="date"
            id="birthdate"
            name="birthdate"
            value={formData.birthdate}
            onChange={handleInputChange}
            required
            className="mt-1 p-2 w-full border rounded-md"
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
            성별
          </label>
          <select id="gender" name="gender" value={formData.gender} onChange={handleInputChange} required className="mt-1 p-2 w-full border rounded-md">
            <option value="">선택하세요</option>
            <option value="male">남성</option>
            <option value="female">여성</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="region" className="block text-sm font-medium text-gray-700">
            지역
          </label>
          <select id="region" name="region" value={formData.region} onChange={handleInputChange} required className="mt-1 p-2 w-full border rounded-md">
            <option value="">선택하세요</option>
            {seoulDistricts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="job" className="block text-sm font-medium text-gray-700">
            직무
          </label>
          <select id="job" name="job" value={formData.job} onChange={handleInputChange} required className="mt-1 p-2 w-full border rounded-md">
            <option value="">선택하세요</option>
            <option value="frontend">프론트엔드</option>
            <option value="backend">백엔드</option>
            <option value="fullstack">풀스택</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="career" className="block text-sm font-medium text-gray-700">
            경력
          </label>
          <select id="career" name="career" value={formData.career} onChange={handleInputChange} required className="mt-1 p-2 w-full border rounded-md">
            <option value="">선택하세요</option>
            <option value="newbie">신입</option>
            <option value="under3">경력(3년 이하)</option>
            <option value="over3">경력(3년 이상)</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="education" className="block text-sm font-medium text-gray-700">
            학력
          </label>
          <select id="education" name="education" value={formData.education} onChange={handleInputChange} required className="mt-1 p-2 w-full border rounded-md">
            <option value="">선택하세요</option>
            <option value="high">고졸</option>
            <option value="college">대졸</option>
            <option value="junior">초대졸</option>
          </select>
        </div>
       
        <button 
          type="submit" 
          disabled={isLoading || success}
          className="w-full bg-gray-300 text-black p-2 rounded-md hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? '저장 중...' : '완료'}
        </button>
      </form>
    </div>
  );
};

export default SignInfo;
