import { useState } from 'react';
import { Award, ShoppingBag, CalendarCheck, Coins, Compass, Settings, AlertCircle, ArrowUpRight } from 'lucide-react';
import './Auth.css';

function MyPage({ user, onLogout }) {
  // 사용자의 모의 상태값 (등급 시뮬레이터를 위해 로컬 상태화)
  const [orderCount, setOrderCount] = useState(user?.ordersCount || 12);
  const [points, setPoints] = useState(user?.points || 5200);

  // 주문 횟수에 따른 등급 및 혜택 산정 로직
  const getMembershipDetails = (count) => {
    if (count < 5) {
      return {
        levelName: '밀가루 등급 🌾',
        levelClass: 'level-flour',
        desc: '골든크러스트의 아기 빵 고객님! 오븐에 들어가기 전 맑은 상태입니다.',
        benefit: '신규 가입 10% 웰컴 쿠폰 발급',
        nextLevel: '생반죽 등급',
        nextRemain: 5 - count,
        percent: (count / 5) * 100
      };
    } else if (count < 10) {
      return {
        levelName: '생반죽 등급  dough',
        levelClass: 'level-dough',
        desc: '식빵이 오븐에서 부풀어 오르듯, 단골 빵 매니아로 숙성되어 가는 단계입니다.',
        benefit: '생일 축하 식빵 교환권 제공 & 포인트 3% 적립',
        nextLevel: '골든크러스트 등급',
        nextRemain: 10 - count,
        percent: ((count - 5) / 5) * 100
      };
    } else {
      return {
        levelName: '골든크러스트 등급 👑',
        levelClass: 'level-gold',
        desc: '매일 아침 고소한 빵 냄새를 함께하는 골든크러스트의 최고 VIP 오븐 마스터!',
        benefit: '매월 식빵 무료 시식 쿠폰 1매 & 매장 방문 시 아메리카노 상시 무료 제공 & 포인트 5% 적립',
        nextLevel: '최고 등급 달성 완료!',
        nextRemain: 0,
        percent: 100
      };
    }
  };

  const member = getMembershipDetails(orderCount);

  // 모의 주문 목록
  const orders = [
    { id: 'ORD-20260520-09', date: '2026-05-20', name: '골든 버터 식빵 외 1건', price: 11700, status: 'completed' },
    { id: 'ORD-20260512-14', date: '2026-05-12', name: '리치 우유 식빵 2개', price: 11000, status: 'completed' },
    { id: 'ORD-20260430-11', date: '2026-04-30', name: '공주 알밤 식빵 1개', price: 6800, status: 'completed' }
  ];

  // 모의 매장 방문 수령 예약 내역
  const bookings = [
    { id: 'RES-99812', date: '2026-06-01', time: '10:30', bread: '천연 발효 통밀 식빵 1개', status: 'pending' }
  ];

  return (
    <div className="mypage-container fade-in container">
      {/* 1. 마이페이지 타이틀 */}
      <div className="mypage-title-row">
        <div>
          <h2 className="brand-font">My Atelier</h2>
          <p>내 등급 정보와 식빵 예약, 최근 주문 이력을 한눈에 확인하세요.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={onLogout}>로그아웃</button>
      </div>

      {/* 2. 대시보드 그리드 */}
      <div className="mypage-grid">
        
        {/* 왼쪽 섹션: 회원 카드 및 등급 시뮬레이터 */}
        <div className="mypage-left-panel">
          
          {/* 가상 회원 카드 */}
          <div className={`member-card ${member.levelClass}`}>
            <div className="card-top-row">
              <span className="card-chip">✨</span>
              <span className="card-brand brand-font">GOLDEN CRUST</span>
            </div>
            
            <div className="card-mid-row">
              <h3 className="card-user-name">{user?.name}</h3>
              <p className="card-user-email">{user?.email}</p>
            </div>
            
            <div className="card-bottom-row">
              <div>
                <span className="card-label">MEMBERSHIP</span>
                <p className="card-val">{member.levelName}</p>
              </div>
              <div className="text-right">
                <span className="card-label">JOINED</span>
                <p className="card-val">{user?.joinedAt || '2026-05-28'}</p>
              </div>
            </div>
          </div>

          {/* 등급제 시뮬레이터 인터랙티브 위젯 */}
          <div className="level-simulator card">
            <div className="simulator-header">
              <Award size={20} className="icon-gold" />
              <h4>단골 식빵 등급 시뮬레이터</h4>
            </div>
            <p className="sim-info">최근 1년간의 구매 실적에 따라 회원 등급이 자동으로 반영됩니다. 바를 움직여 시뮬레이션해 보세요!</p>
            
            <div className="slider-container">
              <div className="slider-label-row">
                <span>구매 횟수: <strong>{orderCount}회</strong></span>
                <span className="level-badge">{member.levelName.split(' ')[0]}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="15" 
                value={orderCount}
                onChange={(e) => setOrderCount(parseInt(e.target.value))}
                className="range-slider"
              />
              <div className="slider-ticks">
                <span>0회</span>
                <span>5회 (반죽)</span>
                <span>10회 (골든)</span>
                <span>15회+</span>
              </div>
            </div>

            {/* 등급 상태 세부 내용 */}
            <div className="simulator-results bg-beige-box">
              <p className="sim-desc">"{member.desc}"</p>
              
              {/* 게이지바 */}
              <div className="progress-group">
                <div className="progress-labels">
                  <span>다음 등급: {member.nextLevel}</span>
                  <span>{member.nextRemain > 0 ? `${member.nextRemain}회 남음` : '달성 완료 🎉'}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${member.percent}%` }} />
                </div>
              </div>

              {/* 혜택 안내 */}
              <div className="benefit-info-row">
                <AlertCircle size={16} className="icon-gold" />
                <p><strong>등급 혜택:</strong> {member.benefit}</p>
              </div>
            </div>
          </div>

        </div>

        {/* 오른쪽 섹션: 마일리지 적립 정보, 최근 주문 내역, 예약 리스트 */}
        <div className="mypage-right-panel">
          
          {/* 머니/마일리지 정보 */}
          <div className="points-box card">
            <div className="point-item border-right-dash">
              <div className="point-icon-box">
                <Coins size={20} />
              </div>
              <div>
                <span className="point-lbl">보유 마일리지</span>
                <h3>{points.toLocaleString()} P</h3>
              </div>
            </div>
            
            <div className="point-item">
              <div className="point-icon-box yellow">
                <Award size={20} />
              </div>
              <div>
                <span className="point-lbl">사용 가능 쿠폰</span>
                <h3>2 장</h3>
              </div>
            </div>
          </div>

          {/* 식빵 픽업 예약 내역 */}
          <div className="mypage-section card">
            <div className="section-title-row">
              <CalendarCheck size={18} />
              <h4>오븐 예약 & 픽업 내역</h4>
            </div>
            
            {bookings.length === 0 ? (
              <p className="empty-table-text">현재 매장 예약 수령 건이 없습니다.</p>
            ) : (
              <div className="booking-list">
                {bookings.map((b) => (
                  <div key={b.id} className="booking-item">
                    <div className="booking-left">
                      <span className="booking-date-badge">{b.date}</span>
                      <div className="booking-info">
                        <h5>{b.bread}</h5>
                        <span>수령 예정 시간: <strong>{b.time}</strong></span>
                      </div>
                    </div>
                    <span className="badge badge-success">예약 완료</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 최근 구매 정보 리스트 */}
          <div className="mypage-section card">
            <div className="section-title-row">
              <ShoppingBag size={18} />
              <h4>최근 주문 내역</h4>
            </div>
            
            <div className="order-history-list">
              {orders.map((o) => (
                <div key={o.id} className="order-history-item">
                  <div className="order-main-info">
                    <span className="order-date">{o.date}</span>
                    <span className="order-id">{o.id}</span>
                    <h5 className="order-title-name">{o.name}</h5>
                  </div>
                  <div className="order-price-status">
                    <span className="order-cash">{o.price.toLocaleString()}원</span>
                    <span className="badge badge-primary">배송 완료</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default MyPage;
