import Header from './Header';
import Footer from './Footer';
import './Layout.css';

function Layout({ children, isLoggedIn, onLogout, user }) {
  return (
    <div className="layout-wrapper">
      {/* 글로벌 공통 헤더 */}
      <Header 
        isLoggedIn={isLoggedIn}
        onLogout={onLogout}
        user={user}
      />

      {/* 동적 본문 콘텐츠 영역 */}
      <main className="layout-main fade-in">
        {children}
      </main>

      {/* 글로벌 공통 푸터 */}
      <Footer />
    </div>
  );
}

export default Layout;
