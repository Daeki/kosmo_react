import { useState } from 'react';
import { Search, Heart, ShoppingCart, Check, X, Star, Sparkles } from 'lucide-react';
import './ProductList.css';

// 상품 데이터 모음
const productsData = [
  {
    id: 'milk-shokupan',
    name: '리치 우유 식빵',
    category: 'signature',
    price: 5500,
    tag: 'Best',
    emoji: '🥛',
    shortDesc: '물 한 방울 없이 국산 유기농 우유로만 채운 결이 다른 촉촉함',
    longDesc: '골든크러스트의 베스트셀러! 저온 24시간 공법을 거쳐 우유 단백질의 쫄깃함이 오롯이 살아있습니다. 잼이나 버터 없이 빵 결을 결대로 찢어서 그냥 먹을 때 가장 부드럽고 맛있습니다.',
    ingredients: '유기농 강력분(캐나다산) 55%, 국산 유기농 우유 35%, 천연 효모, 무염 버터',
    allergy: '밀, 우유 함유',
    bakingDays: '매일 굽고 판매',
    weight: '420g',
    calories: '1,120 kcal',
    rating: 4.9,
    reviews: 128,
    status: 'available'
  },
  {
    id: 'butter-shokupan',
    name: '골든 버터 식빵',
    category: 'signature',
    price: 6200,
    tag: 'Signature',
    emoji: '🧈',
    shortDesc: '프랑스 고메 버터향과 달콤한 버터 글레이징의 환상적 조화',
    longDesc: 'AOP 인증 프랑스산 고급 버터를 아낌없이 듬뿍 넣어 구워냈습니다. 오븐에서 꺼내자마자 발라내는 특제 시럽 글레이징 덕분에 겉은 바삭하고 속은 믿을 수 없을 정도로 기름지고 풍요로운 버터향으로 가득 찬 한 덩이입니다.',
    ingredients: '프랑스산 유기농 밀가루 50%, AOP 고메 버터 22%, 국산 우유, 벌꿀',
    allergy: '밀, 우유, 대두 함유',
    bakingDays: '매일 굽고 판매',
    weight: '380g',
    calories: '1,350 kcal',
    rating: 5.0,
    reviews: 95,
    status: 'available'
  },
  {
    id: 'chestnut-shokupan',
    name: '공주 알밤 식빵',
    category: 'sweet',
    price: 6800,
    tag: 'Best',
    emoji: '🌰',
    shortDesc: '충남 공주산 알밤이 통째로 듬뿍, 바삭한 소보로 토핑',
    longDesc: '가짜 통조림 밤이 아닙니다! 알이 굵고 달콤한 충남 공주산 통 알밤을 식빵 한 통당 가득 채워 넣어 빵 반, 밤 반이라는 찬사를 듣는 시그니처 단과자 식빵입니다. 위에 얹어 구운 땅콩 고소함의 소보로가 씹는 맛을 더해 줍니다.',
    ingredients: '공주 밤 30%, 유기농 강력분 45%, 무염버터, 땅콩 소보로 크럼블',
    allergy: '밀, 우유, 땅콩, 대두 함유',
    bakingDays: '매일 굽고 판매',
    weight: '480g',
    calories: '1,250 kcal',
    rating: 4.8,
    reviews: 142,
    status: 'available'
  },
  {
    id: 'wholewheat-shokupan',
    name: '천연 발효 통밀 식빵',
    category: 'healthy',
    price: 6000,
    tag: 'Health',
    emoji: '🌾',
    shortDesc: '무설탕! 100% 통밀과 천연 사워도우로 구워내 속이 편한 식빵',
    longDesc: '다이어터와 건강을 생각하시는 분들을 위한 건강 호밀/통밀 식빵입니다. 설탕, 계란, 우유를 전혀 넣지 않고 자연 배양한 사워도우 효모만을 사용하여 구수한 산미와 씹을수록 올라오는 곡물의 단맛을 완성했습니다. 소화가 정말 잘 됩니다.',
    ingredients: '국산 유기농 통밀가루 70%, 호밀가루 15%, 천연 사워도우 효모, 천일염',
    allergy: '밀 함유 (비건 가능)',
    bakingDays: '화, 목, 토, 일 구움',
    weight: '450g',
    calories: '920 kcal',
    rating: 4.7,
    reviews: 84,
    status: 'available'
  },
  {
    id: 'chocolate-shokupan',
    name: '진한 벨기에 초코 식빵',
    category: 'sweet',
    price: 6500,
    tag: 'New',
    emoji: '🍫',
    shortDesc: '벨기에 다크 초콜릿 칩이 녹아 흐르는 초코 마블 식빵',
    longDesc: '달기만 한 가공 초콜릿이 아닌 카카오 함량 55%의 벨기에산 고급 리얼 다크 초콜릿 칩을 반죽에 고루 롤링하여 말아 구웠습니다. 에어프라이어에 3분 돌려 드시면 초콜릿이 사르르 녹아 흘러 극락의 맛을 선사합니다.',
    ingredients: '벨기에산 다크초콜릿 20%, 유기농 강력분 50%, 코코아 매스 5%, 생크림',
    allergy: '밀, 우유, 대두 함유',
    bakingDays: '매일 굽고 판매',
    weight: '400g',
    calories: '1,420 kcal',
    rating: 4.9,
    reviews: 67,
    status: 'available'
  },
  {
    id: 'cheese-shokupan',
    name: '트리플 체다 치즈 식빵',
    category: 'savory',
    price: 6700,
    tag: 'Popular',
    emoji: '🧀',
    shortDesc: '롤치즈, 모짜렐라, 체다치즈 3종이 큐브처럼 박힌 고소짭조름 치즈 식빵',
    longDesc: '치즈 매니아를 위해 태어났습니다! 반죽 속에 노란 체다 치즈와 쫀득한 롤치즈를 통째로 넣고, 빵 상단에는 구운 모짜렐라 누룽지를 덮어 겉은 짭조름하고 속은 고소하고 부드러운 고밀도 치즈 폭탄 식빵입니다.',
    ingredients: '모짜렐라 8%, 롤치즈 8%, 체다치즈 6%, 유기농 강력분 50%, 무염버터',
    allergy: '밀, 우유 함유',
    bakingDays: '매일 굽고 판매',
    weight: '430g',
    calories: '1,290 kcal',
    rating: 4.8,
    reviews: 73,
    status: 'available'
  },
  {
    id: 'basil-shokupan',
    name: '바질 시금치 페스토 식빵',
    category: 'savory',
    price: 7000,
    tag: 'Chef Pick',
    emoji: '🌿',
    shortDesc: '생바질 페스토와 올리브, 시금치가 들어간 식사 대용 이색 웰빙 식빵',
    longDesc: '이탈리안 레스토랑의 식전 빵을 식빵 한 통으로 재해석했습니다. 향긋한 국산 생바질로 만든 페스토와 블랙 올리브, 다진 시금치가 어우러져 한 조각 슬라이스해 샌드위치를 하거나 토스트하면 이탈리아의 맛이 번져납니다.',
    ingredients: '생바질 페스토 12%, 블랙올리브 8%, 시금치 가루 3%, 올리브유 5%, 유기농 강력분',
    allergy: '밀, 우유, 잣 함유',
    bakingDays: '수, 금, 토, 일 구움',
    weight: '390g',
    calories: '1,050 kcal',
    rating: 4.6,
    reviews: 31,
    status: 'available'
  },
  {
    id: 'fig-shokupan',
    name: '꿀 무화과 피칸 식빵',
    category: 'healthy',
    price: 7200,
    tag: 'New',
    emoji: '🥯',
    shortDesc: '와인에 절인 꿀무화과와 고소한 피칸이 알차게 박힌 곡물 식빵',
    longDesc: '럼과 포도주에 재워내 더욱 쫀득하고 향긋한 건무화과에 버터에 구워 고소함을 더한 피칸 넛츠를 아낌없이 가득 넣었습니다. 씹을 때마다 무화과 씨가 톡톡 터지는 달달함과 바삭함이 특징인 프리미엄 건강 식사 빵입니다.',
    ingredients: '반건조 꿀무화과 18%, 피칸 호두 10%, 유기농 강력분 45%, 보리가루 5%',
    allergy: '밀, 호두 함유',
    bakingDays: '금, 토, 일 구움',
    weight: '460g',
    calories: '1,180 kcal',
    rating: 4.9,
    reviews: 49,
    status: 'soldout' // 시각적 Sold Out 테스트
  }
];

function ProductList() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [favorites, setFavorites] = useState({});

  const categories = [
    { id: 'all', label: '전체 식빵' },
    { id: 'signature', label: '⭐ 시그니처' },
    { id: 'sweet', label: '🍯 달콤한 간식빵' },
    { id: 'savory', label: '🍕 짭조름 식사빵' },
    { id: 'healthy', label: '🥗 건강/웰빙빵' },
  ];

  // 필터링 비즈니스 로직
  const filteredProducts = productsData.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (id, e) => {
    e.stopPropagation(); // 카드 클릭 상세 창 이벤트 전파 방지
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const handleAddToCart = (product) => {
    alert(`[장바구니 추가 완료]\n${product.name} ${quantity}개가 장바구니에 담겼습니다.\n총액: ${(product.price * quantity).toLocaleString()}원`);
    handleCloseModal();
  };

  return (
    <div className="products-container fade-in container">
      {/* 1. 상품 페이지 인트로 */}
      <div className="products-hero">
        <h2 className="brand-font">Golden Crust Selection</h2>
        <p>엄선한 원재료로 건강하고 신선하게 구운 골든크러스트의 명품 식빵 컬렉션</p>
      </div>

      {/* 2. 필터링 및 검색 컨트롤바 */}
      <div className="control-bar">
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="search-box-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="식빵 이름 또는 맛 설명 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-control search-input-field"
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* 3. 상품 카드 그리드 */}
      {filteredProducts.length === 0 ? (
        <div className="empty-products">
          <p className="no-result-emoji">🍞💨</p>
          <h3>찾으시는 식빵이 매장에 아직 출시되지 않았습니다.</h3>
          <p>검색어나 카테고리 필터를 변경해서 다시 시도해 주세요.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className={`product-card card ${product.status === 'soldout' ? 'sold-out' : ''}`}
              onClick={() => handleOpenModal(product)}
            >
              {/* 즐겨찾기 하트 아이콘 */}
              <button 
                className={`fav-btn ${favorites[product.id] ? 'active' : ''}`} 
                onClick={(e) => toggleFavorite(product.id, e)}
                title="찜하기"
              >
                <Heart size={18} fill={favorites[product.id] ? 'currentColor' : 'none'} />
              </button>

              {/* 이미지 영역 역할의 에모지 아트보드 */}
              <div className="product-image-area">
                <span className="product-emoji">{product.emoji}</span>
                {product.tag && (
                  <span className={`card-tag-badge tag-${product.tag.toLowerCase()}`}>
                    {product.tag}
                  </span>
                )}
                {product.status === 'soldout' && (
                  <div className="soldout-overlay">
                    <span>Sold Out</span>
                  </div>
                )}
              </div>

              {/* 정보 텍스트 영역 */}
              <div className="product-info">
                <div className="title-price-row">
                  <h3>{product.name}</h3>
                  <span className="price-tag">{product.price.toLocaleString()}원</span>
                </div>
                <p className="short-desc">{product.shortDesc}</p>
                
                <div className="card-footer-info">
                  <div className="rating-info">
                    <Star size={14} fill="#F2C94C" stroke="#F2C94C" />
                    <span>{product.rating}</span>
                    <span className="review-count">({product.reviews})</span>
                  </div>
                  <span className="baking-status-info">
                    {product.status === 'soldout' ? '품절' : '오븐 구움'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. 상품 상세 보기 팝업 모달 */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={handleCloseModal}>
          <div className="product-modal-content card fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseModal}>
              <X size={20} />
            </button>

            <div className="modal-body-grid">
              {/* 왼쪽 빵 그래픽 아트보드 */}
              <div className="modal-image-panel">
                <div className="modal-emoji-bg">{selectedProduct.emoji}</div>
                <div className="baking-calendar">
                  <Sparkles size={16} />
                  <span>굽는 요일: <strong>{selectedProduct.bakingDays}</strong></span>
                </div>
              </div>

              {/* 오른쪽 디테일 정보 폼 */}
              <div className="modal-details-panel">
                <span className="badge badge-primary">{categories.find(c => c.id === selectedProduct.category)?.label.substring(2)}</span>
                
                <div className="modal-title-header">
                  <h2>{selectedProduct.name}</h2>
                  <p className="modal-price">{selectedProduct.price.toLocaleString()}원</p>
                </div>
                
                <p className="modal-long-desc">{selectedProduct.longDesc}</p>

                {/* 기술적 스펙 요약 리스트 */}
                <div className="bread-specs">
                  <div className="spec-row">
                    <span className="spec-label">단량/중량</span>
                    <span className="spec-val">{selectedProduct.weight}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">총 칼로리</span>
                    <span className="spec-val">{selectedProduct.calories}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">원재료 함량</span>
                    <span className="spec-val">{selectedProduct.ingredients}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">알레르기 정보</span>
                    <span className="spec-val allergy-alert">{selectedProduct.allergy}</span>
                  </div>
                </div>

                {/* 수량 선택 및 총 계산 영역 */}
                {selectedProduct.status === 'available' ? (
                  <div className="purchase-controls">
                    <div className="qty-selector">
                      <button 
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        disabled={quantity <= 1}
                        className="qty-btn"
                      >
                        -
                      </button>
                      <span className="qty-number">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(q => q + 1)}
                        className="qty-btn"
                      >
                        +
                      </button>
                    </div>

                    <div className="total-calculation">
                      <span>총 금액</span>
                      <span className="calc-total">{(selectedProduct.price * quantity).toLocaleString()}원</span>
                    </div>

                    <div className="modal-action-buttons">
                      <button 
                        className="btn btn-outline" 
                        onClick={() => {
                          setFavorites(prev => ({ ...prev, [selectedProduct.id]: !prev[selectedProduct.id] }));
                        }}
                      >
                        <Heart size={18} fill={favorites[selectedProduct.id] ? 'currentColor' : 'none'} className={favorites[selectedProduct.id] ? 'text-danger' : ''} />
                        <span>{favorites[selectedProduct.id] ? '찜 취소' : '위시리스트'}</span>
                      </button>
                      <button 
                        className="btn btn-primary flex-1" 
                        onClick={() => handleAddToCart(selectedProduct)}
                      >
                        <ShoppingCart size={18} />
                        <span>장바구니 담기</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="modal-sold-out-box">
                    <p>죄송합니다. 오늘 준비된 식빵 분량이 전부 소진되었습니다.</p>
                    <button className="btn btn-outline w-full" disabled>
                      품절 (Sold Out)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList;
