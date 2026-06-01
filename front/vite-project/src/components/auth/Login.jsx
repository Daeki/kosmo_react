import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Lock } from 'lucide-react';
import './Auth.css';

function Login({ onLoginSuccess }) {
  // 로그인 입력 상태 (MemberDTO 매핑)
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPw, setLoginPw] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginUsername || !loginPw) {
      alert('아이디와 비밀번호를 입력해 주세요.');
      return;
    }
    
    // 모의 로그인 정보 생성 (MemberDTO 연동)
    const mockUser = {
      username: loginUsername,
      password: loginPw
      // name: loginUsername === 'admin' ? '김제빵' : '홍길동',
      // email: loginUsername === 'admin' ? 'admin@goldencrust.com' : 'user@example.com',
      // level: '골든크러스트 등급',
      // points: 5200,
      // joinedAt: '2026-05-28',
      // ordersCount: 12,
      // favBread: '골든 버터 식빵'
    };

    fetch("http://localhost:8080/member/login", {
      method:"POST",
      headers: {
        "Content-Type": "application/json"
      },
      body:JSON.stringify(mockUser)
    })
        .then(r=>{
          if(!r.ok){
            throw new Error();
          }
          return  r.json();
        })
        .then(r=>{
          console.log(r)
          localStorage.setItem("refreshToken", r.refreshToken);
          sessionStorage.setItem("accessToken", r.accessToken);
        })
        .catch(e=>{
          console.log(e)
        })

    //onLoginSuccess(mockUser);
    //alert(`반갑습니다, ${mockUser.name}님! 골든크러스트 온라인 스토어에 로그인되었습니다.`);
  };

  return (
    <div className="auth-page-wrapper fade-in">
      <div className="auth-page-card card">
        {/* 상단 타이틀 */}
        <div className="auth-title-section">
          <span className="auth-logo-emoji">🍞</span>
          <h2 className="brand-font">GOLDEN CRUST</h2>
          <p>갓 구운 행복을 전하는 식빵 저장소 - 로그인</p>
        </div>

        {/* 로그인 폼 */}
        <form onSubmit={handleLoginSubmit} className="auth-form">
          <div className="form-group">
            <label>아이디 (Username)</label>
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
            <label>비밀번호 (Password)</label>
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

        <div className="auth-switch-helper">
          <span>골든크러스트의 회원이 아니신가요?</span>
          <Link to="/signup" className="auth-switch-link">회원가입 페이지로</Link>
        </div>
        
        <div className="auth-social-mock border-top-dash">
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

export default Login;
