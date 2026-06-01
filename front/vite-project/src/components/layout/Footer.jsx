import { Mail, Phone, MapPin, Clock, Camera, Share2 } from 'lucide-react';
import './Layout.css';

function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('골든크러스트 뉴스레터 구독이 신청되었습니다! 갓 구운 빵 소식을 보내드릴게요.');
    e.target.reset();
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* 브랜드 섹션 */}
          <div className="footer-brand-info">
            <h3 className="footer-logo brand-font">🍞 GOLDEN CRUST</h3>
            <p className="footer-slogan">
              엄선된 유기농 밀가루와 100% 천연 효모를 사용하여 매일 아침 정성껏 구워내는 프리미엄 수제 식빵 전문점입니다.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon-btn" title="인스타그램"><Camera size={18} /></a>
              <a href="#" className="social-icon-btn" title="공유하기"><Share2 size={18} /></a>
            </div>
          </div>

          {/* 영업시간 섹션 */}
          <div className="footer-hours">
            <h4>Baking Hours</h4>
            <ul className="footer-links-list">
              <li>
                <Clock size={16} className="icon-gold" />
                <div>
                  <strong>화요일 - 일요일</strong>
                  <span>오전 08:00 - 오후 08:00</span>
                  <span className="bread-sold-out-note">* 당일 준비된 빵 소진 시 조기 마감</span>
                </div>
              </li>
              <li>
                <Clock size={16} className="icon-muted" />
                <div>
                  <strong>정기 휴무</strong>
                  <span>매주 월요일</span>
                </div>
              </li>
            </ul>
          </div>

          {/* 연락처 및 오시는 길 */}
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <ul className="footer-links-list">
              <li>
                <MapPin size={16} />
                <span>서울특별시 마포구 독막로 88-1 (상수동)</span>
              </li>
              <li>
                <Phone size={16} />
                <span>02-123-4567</span>
              </li>
              <li>
                <Mail size={16} />
                <span>contact@goldencrust.com</span>
              </li>
            </ul>
          </div>

          {/* 뉴스레터 구독 */}
          <div className="footer-newsletter">
            <h4>Fresh Bread News</h4>
            <p>매주 새로운 식빵 출시 정보와 오븐에서 빵 나오는 알림을 메일로 구독해 보세요.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="이메일 주소를 입력해 주세요" 
                required 
                className="form-control newsletter-input"
              />
              <button type="submit" className="btn btn-primary btn-newsletter">
                구독
              </button>
            </form>
          </div>
        </div>
      </div>
      
      {/* 푸터 최하단 카피라이트 */}
      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="copyright">
            &copy; {new Date().getFullYear()} GOLDEN CRUST. All Rights Reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#">이용약관</a>
            <span className="divider">|</span>
            <a href="#">개인정보처리방침</a>
            <span className="divider">|</span>
            <a href="#">고객센터</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
