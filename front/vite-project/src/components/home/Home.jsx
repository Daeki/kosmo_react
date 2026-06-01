import { Clock, Info, ArrowRight, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  // 오늘 굽는 빵 시간표 데이터
  const bakingSchedule = [
    { time: '08:30', name: '플레인 모닝빵 & 버터 소금빵', status: 'completed', desc: '아침 식사 대용으로 부드럽고 짭조름한 버터의 풍미' },
    { time: '09:30', name: '골든 버터 식빵 (Signature)', status: 'hot', desc: '프랑스 고메 버터를 듬뿍 넣어 겉바속촉의 정석' },
    { time: '10:30', name: '유기농 통밀 식빵 & 흑임자 호밀 식빵', status: 'selling', desc: '100% 통밀과 천연 발효종을 사용해 고소하고 속이 편안한 건강빵' },
    { time: '11:30', name: '리치 우유 식빵 & 달콤 밤 식빵', status: 'selling', desc: '국산 우유로 반죽해 결대로 찢어지는 쫄깃함과 달콤한 통밤의 조화' },
    { time: '13:30', name: '초코 마블 식빵 & 더블 치즈 식빵', status: 'preparing', desc: '벨기에산 다크 초콜릿과 체다/롤치즈가 가득한 간식용 식빵' },
  ];

  // 인기 시그니처 빵 소개 데이터
  const signatures = [
    {
      id: 'milk',
      name: '리치 우유 식빵',
      price: '5,500원',
      desc: '물 한 방울 섞지 않고 100% 국산 유기농 우유로만 반죽하여 생크림 같은 극상의 부드러움을 자랑합니다.',
      tag: 'Best Seller',
      emoji: '🥛'
    },
    {
      id: 'butter',
      name: '골든 버터 식빵',
      price: '6,200원',
      desc: '프랑스 AOP 인증 버터를 넣어 구운 후 골든 크러스트만의 황금빛 버터 글레이징을 입혀 풍미를 극대화했습니다.',
      tag: 'Signature',
      emoji: '🧈'
    },
    {
      id: 'chestnut',
      name: '공주 알밤 식빵',
      price: '6,800원',
      desc: '충남 공주산 명품 밤을 가득 채워 넣고 소보로 토핑을 얹어 달콤하고 바삭한 식감을 동시에 느낄 수 있습니다.',
      tag: 'MD 추천',
      emoji: '🌰'
    }
  ];

  const handleTimeClick = (item) => {
    let alertMsg = `[${item.time} ${item.name}]\n`;
    if (item.status === 'completed') {
      alertMsg += '아침 일찍 구워져 현재 소량 남아 있습니다. 서둘러 매장을 방문해 주세요!';
    } else if (item.status === 'hot') {
      alertMsg += '🔥 방금 오븐에서 나와 김이 모락모락 나는 상태입니다. 가장 맛있을 때입니다!';
    } else if (item.status === 'selling') {
      alertMsg += '현재 매대에서 따끈따끈하게 판매 중인 인기 식빵입니다.';
    } else {
      alertMsg += '현재 정성껏 발효 중입니다. 오후에 갓 구운 빵을 만나보세요!';
    }
    alert(alertMsg);
  };

  return (
    <div className="home-container fade-in">
      {/* 1. 히어로 섹션 */}
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="hero-content container">
          <span className="hero-subtitle brand-font">Slow Baking, Daily Fresh</span>
          <h1 className="hero-title brand-font">
            매일 아침 깨어나는<br />
            <span>황금빛 식빵</span>의 유혹
          </h1>
          <p className="hero-desc">
            골든크러스트는 24시간 동안 천천히 숙성한 유기농 천연 발효종과 최고급 프랑스산 고메 버터만을 고집합니다. 결이 살아있고 쫄깃한 프리미엄 식빵을 만나보세요.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>
              식빵 둘러보기 <ArrowRight size={18} />
            </button>
            <a href="#schedule" className="btn btn-outline btn-lg hero-outline-btn">
              오븐 시간표 보기
            </a>
          </div>
        </div>
        {/* 장식용 연기 이펙트 및 아이콘 */}
        <div className="hero-bg-icon">🍞</div>
      </section>

      {/* 2. 브랜드 스토리 섹션 */}
      <section className="story-section container">
        <div className="story-grid">
          <div className="story-image-box">
            <div className="story-card-decor">
              <span className="decor-text">Since 2021</span>
              <h4>100% Handcrafted</h4>
              <p>기계식 대량 생산을 배제하고, 모든 반죽 성형을 제빵사가 직접 손으로 진행합니다.</p>
            </div>
            <div className="story-emoji-bg">🥖🥯🥐🥨</div>
          </div>
          
          <div className="story-text-box">
            <span className="section-badge brand-font">Our Story</span>
            <h2>빵의 본질에 집중하며, 건강한 결을 만듭니다.</h2>
            <p className="story-highlight">
              "식빵은 매일 먹는 주식이기에 속이 편안해야 합니다."
            </p>
            <p className="story-paragraph">
              화학 첨가물이나 방부제를 절대 사용하지 않고, 오직 유기농 밀가루, 신선한 효모, 천연 버터, 그리고 시간의 기다림으로 완성합니다. 저온에서 하루 동안 천천히 익어간 반죽은 오븐 속에서 풍부한 가스와 풍미를 가두어 쫄깃하면서도 사르르 녹는 질감을 냅니다.
            </p>
            <div className="story-features">
              <div className="feature-item">
                <span className="feature-num">01</span>
                <div>
                  <h5>유기농 통밀 & 천연 발효종</h5>
                  <p>속이 더부룩하지 않고 소화가 잘 되도록 자연 발효를 거칩니다.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-num">02</span>
                <div>
                  <h5>AOP 인증 고메 버터</h5>
                  <p>풍부한 유지방 함량으로 고소하고 깊은 버터의 풍미를 담았습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 오늘의 굽는 시간표 (Baking Schedule) */}
      <section id="schedule" className="schedule-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge brand-font">Live Baking Schedule</span>
            <h2>오늘의 오븐 굽기 시간표</h2>
            <p>매일 정해진 시간에 갓 구워져 나오는 따끈한 식빵의 타임라인을 확인하세요.</p>
          </div>

          <div className="timeline-container">
            <div className="timeline-bar" />
            
            <div className="timeline-items">
              {bakingSchedule.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`timeline-item ${item.status}`} 
                  onClick={() => handleTimeClick(item)}
                >
                  <div className="time-badge">
                    <Clock size={14} />
                    <span>{item.time}</span>
                  </div>
                  
                  <div className="timeline-content">
                    <div className="content-header">
                      <h4>{item.name}</h4>
                      {item.status === 'completed' && <span className="status-pill gray">구움 완료</span>}
                      {item.status === 'hot' && <span className="status-pill red animate-pulse">🔥 방금 구워짐!</span>}
                      {item.status === 'selling' && <span className="status-pill gold">판매 중</span>}
                      {item.status === 'preparing' && <span className="status-pill light-gold">준비 중</span>}
                    </div>
                    <p className="timeline-desc">{item.desc}</p>
                    <span className="timeline-click-note">클릭하여 실시간 재고 상태 보기</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="schedule-info-box">
            <Info size={18} />
            <p>단체 주문(15개 이상)은 최소 2일 전 전화로 예약해 주시면 원하시는 시간대에 맞춰 준비해 드립니다.</p>
          </div>
        </div>
      </section>

      {/* 4. 시그니처 베스트셀러 섹션 */}
      <section className="featured-section container">
        <div className="section-header">
          <span className="section-badge brand-font">Signature Menu</span>
          <h2>골든크러스트 대표 식빵</h2>
          <p>첫 방문이시라면, 가장 많은 고객들께 사랑받는 세 가지 시그니처 빵을 추천합니다.</p>
        </div>

        <div className="signatures-grid">
          {signatures.map((item) => (
            <div key={item.id} className="signature-card card">
              <div className="sig-emoji-box">{item.emoji}</div>
              <div className="sig-badge-box">
                <span className="badge badge-primary">{item.tag}</span>
              </div>
              <h3>{item.name}</h3>
              <p className="sig-price">{item.price}</p>
              <p className="sig-desc">{item.desc}</p>
              <div className="sig-footer">
                <button 
                  className="btn btn-outline btn-sm w-full"
                  onClick={() => {
                    alert(`${item.name} 상세 정보 확인을 위해 상품소개 페이지로 이동합니다.`);
                    navigate('/products');
                  }}
                >
                  상세 보기 <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
