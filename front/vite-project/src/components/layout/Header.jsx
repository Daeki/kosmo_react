import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, User, ShoppingBag, LogOut, ChevronRight, UserPlus } from 'lucide-react';
import './Layout.css';

function Header({ isLoggedIn, onLogout, user }) {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: '홈' },
    { path: '/products', label: '상품소개' },
    { path: '/notice', label: '공지사항' },
    { path: '/qna', label: '질문답변' },
  ];

  if (!isLoggedIn) {
    navItems.push({ path: '/signup', label: '회원가입' });
  }

  const handleMobileNavClick = (path) => {
    setIsMobileMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* 로고 영역 (홈으로 이동) */}
        <Link to="/" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="logo-icon">🍞</span>
          <span className="logo-text brand-font">GOLDEN CRUST</span>
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && <span className="active-dot" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* 유저 행동 버튼 영역 */}
        <div className="header-actions">
          {/* 쇼핑카트 (시각적 Mockup) */}
          <button className="action-btn" title="장바구니" onClick={() => alert('장바구니 기능은 준비 중입니다!')}>
            <ShoppingBag size={20} />
            <span className="cart-badge">2</span>
          </button>

          {/* 로그인 상태에 따른 버튼 처리 */}
          {isLoggedIn ? (
            <div className="user-profile-menu">
              <Link to="/mypage" className="profile-trigger" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="avatar-mini">
                  {user?.name?.[0] || 'U'}
                </div>
                <span className="user-name">{user?.name}님</span>
              </Link>
              <button className="action-btn logout-btn" title="로그아웃" onClick={onLogout}>
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="header-auth-buttons" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Link to="/signup" className="btn btn-secondary btn-sm signup-trigger-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <UserPlus size={16} />
                <span>회원가입</span>
              </Link>
              <Link to="/login" className="btn btn-primary btn-sm login-trigger-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <User size={16} />
                <span>로그인</span>
              </Link>
            </div>
          )}

          {/* 모바일 햄버거 토글 버튼 */}
          <button className="mobile-toggle-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* 모바일 전체화면 네비게이션 드롭다운 */}
      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleMobileNavClick(item.path)}
              className="mobile-nav-link"
            >
              <span>{item.label}</span>
              <ChevronRight size={18} />
            </button>
          ))}
          
          <div className="mobile-nav-footer">
            {isLoggedIn ? (
              <div className="mobile-user-box">
                <p className="mobile-user-greeting">안녕하세요, <strong>{user?.name}</strong>님!</p>
                <div className="mobile-user-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleMobileNavClick('/mypage')}>마이페이지</button>
                  <button className="btn btn-outline btn-sm" onClick={() => { setIsMobileMenuOpen(false); onLogout(); }}>로그아웃</button>
                </div>
              </div>
            ) : (
              <div className="mobile-auth-buttons" style={{ display: 'flex', gap: '10px', width: '100%' }}>
                <Link to="/login" className="btn btn-primary w-full" onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  <User size={18} />
                  <span>로그인</span>
                </Link>
                <Link to="/signup" className="btn btn-secondary w-full" onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  <UserPlus size={18} />
                  <span>회원가입</span>
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
