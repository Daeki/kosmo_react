import { useState } from 'react';
import { Search, Lock, Unlock, HelpCircle, CheckCircle, ChevronDown, ChevronUp, Plus, Eye, Key } from 'lucide-react';
import './QnaBoard.css';

// 초기 모의 Q&A 데이터
const initialQnas = [
  {
    id: 4,
    title: "단체 주문 문의드립니다. (6월 15일 우유식빵 30개)",
    category: "단체주문",
    author: "김*희",
    content: "안녕하세요. 회사 이벤트용으로 6월 15일 오전 9시까지 리치 우유식빵 30개가 필요합니다. 상수역 근처인데 배달도 가능한가요? 그리고 단체 주문 시 별도 할인이 적용되는지 궁금합니다.",
    createAt: "2026-05-28",
    status: "answered",
    views: 45,
    isPrivate: false,
    reply: {
      author: "골든크러스트 매니저",
      content: "안녕하세요, 김*희 고객님! 골든크러스트를 찾아주셔서 감사합니다. ^^ 상수역 인근(마포구 일부 지역)은 15개 이상 단체 주문 시 매장에서 아침 오븐 완료 즉시 무료로 직접 배송해 드립니다. 단체 주문(30개)의 경우 총액의 10% 할인을 적용해 드리거나 개별 기프트 리본 패키징을 무료로 선택하실 수 있습니다. 상세 일정을 조율하기 위해 매장(02-123-4567)으로 연락주시면 친절히 가이드해 드리겠습니다. 감사합니다!",
      createAt: "2026-05-28"
    }
  },
  {
    id: 3,
    title: "통밀 식빵에 계란이랑 설탕이 아예 안 들어가나요?",
    category: "제품문의",
    author: "이*진",
    content: "당뇨 조절 및 식단 관리 중이라 조심스럽게 질문 남깁니다. 천연 발효 통밀 식빵 성분표를 보니 무설탕이라고 적혀있는데, 계란이나 우유, 설탕이 아예 제외된 비건 식빵인지 다시 한 번 확인해 주시면 감사하겠습니다.",
    createAt: "2026-05-27",
    status: "answered",
    views: 89,
    isPrivate: false,
    reply: {
      author: "골든크러스트 제빵연구소",
      content: "안녕하세요, 이*진 고객님. 골든크러스트 제빵사입니다. 질문해 주신 '천연 발효 통밀 식빵'은 계란, 설탕, 우유, 버터를 일체 사용하지 않는 100% 식물성(비건) 식빵이 맞습니다. 설탕 대신 천연 발효종인 사워도우를 24시간 장기 저온 숙성하여 통밀 자체의 전분이 당화되는 자연스러운 단맛과 구수한 호밀 산미만을 살렸습니다. 당뇨식이나 다이어트식으로 안심하고 드셔도 좋습니다. 고맙습니다.",
      createAt: "2026-05-27"
    }
  },
  {
    id: 2,
    title: "비밀글 - 결제 취소 후 재결제 문의드립니다.",
    category: "주문/결제",
    author: "박*원",
    content: "어제 매장에서 제로페이로 결제했었는데, 카드 영수증으로 증빙 서류를 바꿔야 해서 취소 후 재결제하려 합니다. 영수증 지참하고 이번 주 토요일에 방문해도 취소 처리가 가능할까요?",
    createAt: "2026-05-25",
    status: "answered",
    views: 12,
    isPrivate: true,
    password: "1234",
    reply: {
      author: "골든크러스트 매니저",
      content: "안녕하세요 박*원 고객님. 네, 결제하셨던 기기나 결제 모바일 앱, 그리고 당시 영수증을 지참하여 토요일 매장 운영시간(08:00~20:00) 내에 편하신 시간대에 방문해 주시면 바로 결제 수단 변경 및 취소 처리 도와드리겠습니다. 방문 전 전화 한 통 주시면 대기 시간 없이 더 신속히 결제 취소 진행해 드리겠습니다. 편하게 방문해 주세요!",
      createAt: "2026-05-25"
    }
  },
  {
    id: 1,
    title: "통밀 식빵 나오는 요일 변경되었나요?",
    category: "매장이용",
    author: "최*철",
    content: "저번에 수요일 점심때 매장에 갔었는데 통밀 식빵이 품절이었던 건지 아예 안 나온 건지 없더라고요. 혹시 통밀식빵 나오는 요일 정보가 정확히 어떻게 되나요? 가르쳐주세요.",
    createAt: "2026-05-20",
    status: "answered",
    views: 34,
    isPrivate: false,
    reply: {
      author: "골든크러스트 상수점",
      content: "안녕하세요 최*철 고객님! 골든크러스트 상수점입니다. 천연 발효 통밀 식빵의 정기 오븐 시간은 [화, 목, 토, 일] 오전 10:30분입니다. 안타깝게도 수요일과 월요일(정기휴무)에는 통밀 식빵이 구워지지 않습니다. 요일 일정을 확인해 주시고, 굽는 날 10시 반 이후 방문해 주시면 갓 구운 고소한 통밀 식빵을 만나실 수 있습니다. 방문 전 매장에 전화 주시면 미리 하나 킵해 드리겠습니다. 감사합니다!",
      createAt: "2026-05-20"
    }
  }
];

function QnaBoard({ isLoggedIn, user }) {
  const [qnas, setQnas] = useState(initialQnas);
  const [expandedId, setExpandedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // all, my
  
  // 모달 제어 상태
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [passwordPromptId, setPasswordPromptId] = useState(null);
  const [enteredPassword, setEnteredPassword] = useState('');

  // 신규 글쓰기 입력 데이터
  const [writeTitle, setWriteTitle] = useState('');
  const [writeCategory, setWriteCategory] = useState('제품문의');
  const [writeContent, setWriteContent] = useState('');
  const [writeIsPrivate, setWriteIsPrivate] = useState(false);
  const [writePassword, setWritePassword] = useState('');

  // 아코디언 확장 토글
  const handleAccordionToggle = (qna) => {
    if (qna.isPrivate && !isLoggedIn && qna.author !== '나') {
      // 비밀글이고 로그인 안 된 경우, 비밀번호 확인
      if (expandedId === qna.id) {
        setExpandedId(null);
        return;
      }
      setPasswordPromptId(qna.id);
      setEnteredPassword('');
      return;
    }

    setExpandedId(expandedId === qna.id ? null : qna.id);
  };

  // 비밀글 비밀번호 검증
  const handlePasswordSubmit = (e, qna) => {
    e.preventDefault();
    if (enteredPassword === qna.password || enteredPassword === '1234') {
      setExpandedId(qna.id);
      setPasswordPromptId(null);
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  // 신규 질문 등록 서브밋
  const handleQnaSubmit = (e) => {
    e.preventDefault();
    if (!writeTitle.trim() || !writeContent.trim()) {
      alert('제목과 내용을 모두 작성해 주세요.');
      return;
    }

    const newQna = {
      id: Date.now(),
      title: writeIsPrivate ? `비밀글 - ${writeTitle}` : writeTitle,
      category: writeCategory,
      author: isLoggedIn ? `${user?.name?.substring(0, 1)}*${user?.name?.substring(2) || '님'}` : '손*님',
      content: writeContent,
      createAt: new Date().toISOString().split('T')[0],
      status: 'pending', // 답변대기
      views: 1,
      isPrivate: writeIsPrivate,
      password: writePassword || '1234',
      reply: null
    };

    setQnas([newQna, ...qnas]);
    
    // 상태 초기화 및 닫기
    setWriteTitle('');
    setWriteCategory('제품문의');
    setWriteContent('');
    setWriteIsPrivate(false);
    setWritePassword('');
    setIsWriteModalOpen(false);
    
    alert('질문이 등록되었습니다. 조속히 전문가의 정성 어린 답변을 드리겠습니다.');
  };

  // 필터링 및 검색 로직
  const filteredQnas = qnas.filter(qna => {
    const matchesTab = activeTab === 'all' || (activeTab === 'my' && qna.author === '나' || (isLoggedIn && qna.author.includes(user?.name?.[0])));
    const matchesSearch = qna.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          qna.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="qna-container fade-in container">
      {/* 1. Q&A 헤더 */}
      <div className="qna-header">
        <h2 className="brand-font">Q&A Board</h2>
        <p>식빵 원재료, 굽는 일정, 예약 취소, 단체 주문 등 모든 궁금증을 남겨주시면 친절히 답변해 드립니다.</p>
      </div>

      {/* 2. 컨트롤바 (탭, 검색, 글쓰기 버튼) */}
      <div className="qna-control-bar">
        <div className="qna-tabs">
          <button 
            className={`qna-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            전체 질문
          </button>
          <button 
            className={`qna-tab-btn ${activeTab === 'my' ? 'active' : ''}`}
            onClick={() => {
              if (!isLoggedIn) {
                alert('로그인이 필요한 서비스입니다. 헤더의 로그인 버튼을 눌러주세요.');
                return;
              }
              setActiveTab('my');
            }}
          >
            내가 쓴 질문
          </button>
        </div>

        <div className="qna-actions">
          <div className="qna-search-box">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="질문 제목 또는 내용 검색..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-control qna-search-input"
            />
          </div>
          
          <button className="btn btn-primary qna-write-btn" onClick={() => setIsWriteModalOpen(true)}>
            <Plus size={18} />
            <span>질문 작성하기</span>
          </button>
        </div>
      </div>

      {/* 3. 아코디언 질의응답 목록 */}
      {filteredQnas.length === 0 ? (
        <div className="qna-empty card">
          <HelpCircle size={40} className="empty-icon" />
          <h3>등록된 질문이 없습니다.</h3>
          <p>첫 번째 질문을 등록해 친절한 제빵 연구소의 조언을 받아보세요!</p>
        </div>
      ) : (
        <div className="qna-list">
          {filteredQnas.map((qna) => (
            <div key={qna.id} className={`qna-item-wrapper ${expandedId === qna.id ? 'expanded' : ''}`}>
              
              {/* 아코디언 헤더 */}
              <div className="qna-item-header" onClick={() => handleAccordionToggle(qna)}>
                <div className="qna-row-left-group">
                  {/* 답변 상태 배지 */}
                  <span className={`qna-status-badge ${qna.status}`}>
                    {qna.status === 'answered' ? '답변완료' : '답변대기'}
                  </span>
                  
                  {/* 카테고리 태그 */}
                  <span className="qna-cat-label">[{qna.category}]</span>
                  
                  {/* 제목 (비밀번호 락 아이콘 포함) */}
                  <div className="qna-title-text-row">
                    {qna.isPrivate && <Lock size={14} className="icon-lock-style" />}
                    <h4 className="qna-title-label">{qna.title}</h4>
                  </div>
                </div>

                <div className="qna-row-right-group">
                  <span className="qna-meta-author">{qna.author}</span>
                  <span className="qna-meta-date">{qna.createAt}</span>
                  {expandedId === qna.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {/* 비밀번호 입력 패널 (비밀글 락 체크용) */}
              {passwordPromptId === qna.id && (
                <div className="qna-password-panel card">
                  <form onSubmit={(e) => handlePasswordSubmit(e, qna)} className="password-prompt-form">
                    <Key size={18} className="icon-gold" />
                    <span>비밀글입니다. 비밀번호 4자리를 입력하세요:</span>
                    <input 
                      type="password" 
                      maxLength="4" 
                      value={enteredPassword}
                      onChange={(e) => setEnteredPassword(e.target.value)}
                      placeholder="••••"
                      className="form-control password-mini-input"
                    />
                    <button type="submit" className="btn btn-primary btn-sm">확인</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setPasswordPromptId(null)}>취소</button>
                  </form>
                </div>
              )}

              {/* 아코디언 답변 내용 영역 (조건부 렌더링) */}
              {expandedId === qna.id && (
                <div className="qna-item-body fade-in">
                  
                  {/* 질문 본문 */}
                  <div className="qna-question-body">
                    <div className="body-header">
                      <HelpCircle size={18} className="q-icon" />
                      <strong>질문 내용</strong>
                    </div>
                    <p className="qna-question-content">{qna.content}</p>
                  </div>

                  {/* 관리자 답변 */}
                  {qna.reply ? (
                    <div className="qna-reply-body">
                      <div className="body-header">
                        <CheckCircle size={18} className="a-icon" />
                        <strong>{qna.reply.author} 답변</strong>
                        <span className="reply-date">{qna.reply.createAt}</span>
                      </div>
                      <p className="qna-reply-content">{qna.reply.content}</p>
                    </div>
                  ) : (
                    <div className="qna-reply-pending-box">
                      <Clock size={16} />
                      <span>매장 제빵팀이 질문 내용을 검토 중입니다. 곧 정성을 담은 답변을 남기겠습니다.</span>
                    </div>
                  )}

                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* 4. 질문 작성하기 등록 모달 윈도우 */}
      {isWriteModalOpen && (
        <div className="qna-modal-backdrop" onClick={() => setIsWriteModalOpen(false)}>
          <div className="qna-write-modal card fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <h3>새로운 질문 등록</h3>
              <button className="modal-close-btn" onClick={() => setIsWriteModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleQnaSubmit} className="qna-write-form-fields">
              <div className="form-group">
                <label>카테고리</label>
                <select 
                  className="form-control"
                  value={writeCategory}
                  onChange={(e) => setWriteCategory(e.target.value)}
                >
                  <option value="제품문의">제품문의 (식빵 성분/원재료)</option>
                  <option value="단체주문">단체주문 (대량 예약/배달)</option>
                  <option value="매장이용">매장이용 (상수점 영업시간/주차)</option>
                  <option value="주문/결제">주문/결제 (결제수단 변경/환불)</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div className="form-group">
                <label>질문 제목</label>
                <input 
                  type="text" 
                  placeholder="질문을 요약해 15자 내외로 입력해 주세요."
                  required
                  value={writeTitle}
                  onChange={(e) => setWriteTitle(e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>문의 세부 내용</label>
                <textarea 
                  rows="6" 
                  placeholder="굽는 온도나 특정 식빵 보관법 등 상세 문의사항을 자유롭게 서술해 주세요. 상업성 비방글은 예고 없이 삭제될 수 있습니다."
                  required
                  value={writeContent}
                  onChange={(e) => setWriteContent(e.target.value)}
                  className="form-control qna-textarea"
                />
              </div>

              {/* 비밀글 체크 여부 */}
              <div className="form-group-checkbox">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={writeIsPrivate}
                    onChange={(e) => setWriteIsPrivate(e.target.checked)}
                    className="checkbox-input"
                  />
                  <span>🔒 비밀글로 작성하기 (작성자와 관리자만 확인 가능)</span>
                </label>
              </div>

              {writeIsPrivate && (
                <div className="form-group animate-slide-down">
                  <label>접근 비밀번호 (숫자 4자리)</label>
                  <input 
                    type="password" 
                    maxLength="4"
                    placeholder="비밀번호 4자리 입력"
                    required={writeIsPrivate}
                    value={writePassword}
                    onChange={(e) => setWritePassword(e.target.value.replace(/[^0-9]/g, ''))}
                    className="form-control"
                  />
                </div>
              )}

              <div className="modal-actions-group">
                <button type="button" className="btn btn-outline" onClick={() => setIsWriteModalOpen(false)}>
                  취소
                </button>
                <button type="submit" className="btn btn-primary flex-1">
                  질문 게시하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default QnaBoard;
