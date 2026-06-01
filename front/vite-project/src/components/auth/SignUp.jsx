import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Mail } from 'lucide-react';
import './Auth.css';

function SignUp() {
  const navigate = useNavigate();

  // 회원가입 입력 상태 (MemberDTO 매핑)
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPw, setSignupPw] = useState('');
  const [signupPwConfirm, setSignupPwConfirm] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    // if (!username || !name || !signupEmail || !signupPw || !signupPwConfirm) {
    //   alert('모든 필수 항목을 입력해 주세요.');
    //   return;
    // }
    if (signupPw !== signupPwConfirm) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    if (!agreeTerms) {
      alert('이용약관 및 개인정보 수집 이용에 동의해 주세요.');
      return;
    }

    // 전송할 MemberDTO 구조 확인용
    const memberDTO = {
      username: username,
      password: signupPw,
      passwordCheck: signupPwConfirm,
      name: name,
      email: signupEmail
    };
    console.log("회원 등록 전송 데이터 (MemberDTO):", memberDTO);
    fetch("http://localhost:8080/member/join", {
      method:"POST",
      headers: {
        "Content-Type": "application/json"
      },
      body:JSON.stringify(memberDTO)
    })
        .then(r=>{
          if(!r.ok){
            throw new Error();
          }
          return r.json();
        })
        .then(r=>{
          alert(`회원가입이 완료되었습니다!\n아이디: ${username}\n가입 축하 [식빵 1천원 할인 쿠폰]이 발급되었습니다. 로그인 페이지로 이동합니다.`);
          navigate('/login');
        })
        .catch(e => {
          alert('회원가입 실패')
        })



  };

  return (
    <div className="auth-page-wrapper fade-in">
      <div className="auth-page-card card">
        {/* 상단 타이틀 */}
        <div className="auth-title-section">
          <span className="auth-logo-emoji">🍞</span>
          <h2 className="brand-font">GOLDEN CRUST</h2>
          <p>갓 구운 행복을 전하는 식빵 저장소 - 회원가입</p>
        </div>

        {/* 회원가입 폼 (MemberDTO 규격) */}
        <form onSubmit={handleSignupSubmit} className="auth-form">
          <div className="form-group">
            <label>아이디 (Username)</label>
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
              <span>[필수] 이용약관 및 개인정보 수집 동의</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary w-full auth-submit-btn">
            회원가입 완료하기
          </button>
        </form>

        <div className="auth-switch-helper">
          <span>이미 골든크러스트 계정이 있으신가요?</span>
          <Link to="/login" className="auth-switch-link">로그인 페이지로</Link>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
