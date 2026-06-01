import { useState } from 'react';
import { X, Mail, Lock, User, CheckCircle } from 'lucide-react';
import './Auth.css';

function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState('login'); // login, signup
  
  // 로그인 입력 상태 (MemberDTO 매핑)
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPw, setLoginPw] = useState('');

  // 회원가입 입력 상태 (MemberDTO 매핑)
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPw, setSignupPw] = useState('');
  const [signupPwConfirm, setSignupPwConfirm] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  if (!isOpen) return null;

  // 로그인 제출
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginUsername || !loginPw) {
      alert('아이디와 비밀번호를 입력해 주세요.');
      return;
    }
    
    // 모의 로그인 정보 생성 (MemberDTO 연동)
    const mockUser = {
      username: loginUsername,
      name: loginUsername === 'admin' ? '김제빵' : '홍길동',
      email: loginUsername === 'admin' ? 'admin@goldencrust.com' : 'user@example.com',
      level: '골든크러스트 등급',
      points: 5200,
      joinedAt: '2026-05-28',
      ordersCount: 12,
      favBread: '골든 버터 식빵'
    };

    onLoginSuccess(mockUser);
    onClose();
    alert(`반갑습니다, ${mockUser.name}님! 골든크러스트 온라인 스토어에 로그인되었습니다.`);
  };

  // 회원가입 제출 (MemberDTO 데이터 바인딩)
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!username || !name || !signupEmail || !signupPw || !signupPwConfirm) {
      alert('모든 필수 항목을 입력해 주세요.');
      return;
    }
    if (signupPw !== signupPwConfirm) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    if (!agreeTerms) {
      alert('이용약관 및 개인정보 수집 이용에 동의해 주세요.');
      return;
    }

    // 전송할 MemberDTO 포맷 데이터 구성 확인용 콘솔로그
    const memberDTO = {
      username: username,
      password: signupPw,
      passwordCheck: signupPwConfirm,
      name: name,
      email: signupEmail
    };
    console.log("전송할 회원 데이터 (MemberDTO):", memberDTO);

    alert(`회원가입이 완료되었습니다!\n아이디: ${username}\n가입 축하 [식빵 1천원 할인 쿠폰]이 발급되었습니다. 로그인해 주세요.`);
    
    // 회원가입 후 자동으로 로그인 탭으로 이동 및 아이디 기입
    setActiveTab('login');
    setLoginUsername(username);
    setLoginPw('');
  };

  return (
    <div className="auth-backdrop" onClick={onClose}>
      <div className="auth-modal-card card fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close-btn" onClick={onClose} title="닫기">
          <X size={20} />
        </button>

        {/* 상단 타이틀 */}
        <div className="auth-title-section">
          <span className="auth-logo-emoji">🍞</span>
          <h2 className="brand-font">GOLDEN CRUST</h2>
          <p>갓 구운 행복을 전하는 식빵 저장소</p>
        </div>

        {/* 탭 헤더 */}
        <div className="auth-tab-headers">
          <button 
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            로그인
          </button>
          <button 
            className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            회원가입
          </button>
        </div>

        {/* 로그인 폼 */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="auth-form fade-in">
            <div className="form-group">
              <label>아이디</label>
              <div className="input-with-icon">
                <User size={16} className="input-icon" />
                <input 
                  type="text" 
                  placeholder="아이디 입력"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>비밀번호</label>
              <div className="input-with-icon">
                <Lock size={16} className="input-icon" />
                <input 
                  type="password" 
                  placeholder="비밀번호 입력"
                  required
                  value={loginPw}
                  onChange={(e) => setLoginPw(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
            </div>

            <div className="login-assist-row">
              <label className="checkbox-label-sm">
                <input type="checkbox" className="checkbox-sm" />
                <span>로그인 상태 유지</span>
              </label>
              <a href="#" className="forgot-pw-link" onClick={() => alert('아이디/비밀번호 찾기 기능은 구현 준비 중입니다.')}>아이디/PW 찾기</a>
            </div>

            <button type="submit" className="btn btn-primary w-full auth-submit-btn">
              로그인하기
            </button>
          </form>
        ) : (
          /* 회원가입 폼 (MemberDTO 매핑 구조) */
          <form onSubmit={handleSignupSubmit} className="auth-form fade-in">
            <div className="form-group">
              <label>아이디 (ID)</label>
              <div className="input-with-icon">
                <User size={16} className="input-icon" />
                <input 
                  type="text" 
                  placeholder="사용할 아이디 입력"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>이름 (Name)</label>
              <div className="input-with-icon">
                <User size={16} className="input-icon" />
                <input 
                  type="text" 
                  placeholder="실명 입력"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>이메일 주소 (Email)</label>
              <div className="input-with-icon">
                <Mail size={16} className="input-icon" />
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  required
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>비밀번호 (Password)</label>
              <div className="input-with-icon">
                <Lock size={16} className="input-icon" />
                <input 
                  type="password" 
                  placeholder="8자리 이상 입력"
                  required
                  value={signupPw}
                  onChange={(e) => setSignupPw(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>비밀번호 확인 (Password Check)</label>
              <div className="input-with-icon">
                <Lock size={16} className="input-icon" />
                <input 
                  type="password" 
                  placeholder="비밀번호 재입력"
                  required
                  value={signupPwConfirm}
                  onChange={(e) => setSignupPwConfirm(e.target.value)}
                  className="form-control auth-input"
                />
              </div>
              {signupPw && signupPwConfirm && (
                <span className={`pw-match-status ${signupPw === signupPwConfirm ? 'match' : 'no-match'}`}>
                  {signupPw === signupPwConfirm ? '✓ 비밀번호가 일치합니다.' : '✗ 비밀번호가 일치하지 않습니다.'}
                </span>
              )}
            </div>

            <div className="form-group-checkbox border-top-dash">
              <label className="checkbox-label-sm">
                <input 
                  type="checkbox" 
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="checkbox-sm" 
                />
                <span>[필수] 골든크러스트 이용약관 및 개인정보 동의</span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-full auth-submit-btn">
              회원가입 완료하기
            </button>
          </form>
        )}
        
        <div className="auth-social-mock">
          <span className="social-divider">간편 로그인</span>
          <div className="social-mock-buttons">
            <button className="social-mock-btn kakao" onClick={() => alert('카카오 로그인은 준비 중입니다.')}>카카오</button>
            <button className="social-mock-btn naver" onClick={() => alert('네이버 로그인은 준비 중입니다.')}>네이버</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthModal;
