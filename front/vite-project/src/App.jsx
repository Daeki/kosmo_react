import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './components/home/Home';
import ProductList from './components/products/ProductList';
import NoticeList from './components/notice/list';
import NoticeWrite from './components/notice/NoticeWrite';
import QnaBoard from './components/qna/QnaBoard';
import MyPage from './components/auth/MyPage';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';

function App() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // 모의 로그인 처리 콜백
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    // 로그인 성공 시 마이페이지로 이동
    navigate('/mypage');
  };

  // 모의 로그아웃 처리 콜백
  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    navigate('/');
    alert('정상적으로 로그아웃되었습니다.');
  };

  return (
    <Layout
      isLoggedIn={isLoggedIn}
      onLogout={handleLogout}
      user={user}
    >
      <Routes>
        {/* 홈 페이지 */}
        <Route path="/" element={<Home />} />
        
        {/* 상품 소개 */}
        <Route path="/products" element={<ProductList />} />
        
        {/* 공지사항 목록 및 쓰기 */}
        <Route path="/notice" element={<NoticeList />} />
        <Route path="/notice/write" element={<NoticeWrite user={user} />} />
        
        {/* 질문답변 */}
        <Route path="/qna" element={<QnaBoard isLoggedIn={isLoggedIn} user={user} />} />
        
        {/* 로그인 및 회원가입 전용 독립 페이지 */}
        <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/signup" element={<SignUp />} />

        {/* 마이페이지 (보호된 경로: 로그인 시에만 접근 가능) */}
        <Route 
          path="/mypage" 
          element={
            isLoggedIn ? (
              <MyPage user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />

        {/* 잘못된 경로 진입 시 홈으로 리다이렉트 (404 Fallback) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
