import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NoticeDetail from "./NoticeDetail";
import { Search, Pin, ChevronRight, Plus, Eye, AlertCircle } from "lucide-react";
import "./NoticeList.css";

function NoticeList() {
  const navigate = useNavigate();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {

    // DB에서 직접 데이터를 가져오도록 실시간 Fetch 호출만 수행
    fetch("http://localhost:8080/notice/list", {
      method:"GET",
      headers:{
        "Authorization" : "Bearer "+sessionStorage.getItem("accessToken")
      }
    })
      .then(r => {
        if (!r.ok) {
          throw new Error("서버로부터 공지사항 데이터를 읽어올 수 없습니다.");
        }
        return r.json();
      })
      .then(data => {
        // DB에서 가져온 데이터로 목록 상태 갱신
        const formatted = data.map((n, idx) => ({
          ...n,
          // DB 스키마에 부재한 화면 표현 필드만 기본값 지정
          category: n.category || (idx % 2 === 0 ? "안내" : "이벤트"),
          views: n.views || 0,
          isPinned: n.isPinned || false
        }));
        setNotices(formatted);
        setError(null);
        setLoading(false);
      })
      .catch(e => {
        console.error("DB 연동 오류:", e);
        setError("서버 연결에 실패했습니다. DB와 백엔드 서버 구동 상태를 확인해 주세요.");
        setLoading(false);
      });
  }, []);

  // 날짜 안전 포맷터 (LocalDateTime 배열 형식 대응)
  const formatDate = (dateValue) => {
    if (!dateValue) return "-";
    try {
      if (Array.isArray(dateValue)) {
        const month = String(dateValue[1]).padStart(2, '0');
        const day = String(dateValue[2]).padStart(2, '0');
        return `${month}/${day}`;
      }
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) {
        return "-";
      }
      return date.toLocaleDateString('ko-KR', {
        month: '2-digit',
        day: '2-digit'
      });
    } catch (err) {
      return "-";
    }
  };

  // 에러 발생 시 출력할 화면
  if (error) {
    return (
      <div className="notice-container">
        <div className="notice-header">
          <h2 className="notice-title brand-font">Notice Board</h2>
        </div>
        <div className="notice-error-state card">
          <AlertCircle size={40} className="icon-error-sign" />
          <h3>데이터 로드 실패</h3>
          <p className="error-text-detail">{error}</p>
          <button className="btn btn-primary btn-sm retry-btn" onClick={() => window.location.reload()}>
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  // 상세 보기 토글
  if (selectedNotice) {
    return (
      <div className="notice-container">
        <div className="notice-header">
          <div className="notice-header-title-row">
            <div>
              <h2 className="notice-title brand-font">Notice Board</h2>
            </div>
          </div>
        </div>
        <NoticeDetail 
          notice={selectedNotice} 
          onBack={() => setSelectedNotice(null)} 
        />
      </div>
    );
  }

  // 필터링 및 검색 로직
  const filteredNotices = notices.filter(n => {
    const matchesCategory = categoryFilter === "all" || n.category === categoryFilter;
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 중요 공지를 맨 위로 오도록 정렬 (pinned 우선)
  const sortedNotices = [...filteredNotices].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return b.id - a.id; // 최신 글이 위로
  });

  return (
    <div className="notice-container fade-in">
      <div className="notice-header">
        <div className="notice-header-title-row">
          <div>
            <h2 className="notice-title brand-font">Notice Board</h2>
            <p className="notice-subtitle-desc">골든크러스트의 새로운 소식과 다양한 혜택을 전해 드립니다.</p>
          </div>
          <button className="btn btn-primary btn-sm qna-write-btn" onClick={() => navigate('/notice/write')}>
            <Plus size={16} />
            <span>공지 등록</span>
          </button>
        </div>
      </div>

      {/* 카테고리 필터 탭 & 검색바 */}
      <div className="notice-control-bar">
        <div className="notice-category-tabs">
          <button 
            className={`notice-cat-btn ${categoryFilter === "all" ? "active" : ""}`}
            onClick={() => setCategoryFilter("all")}
          >
            전체
          </button>
          <button 
            className={`notice-cat-btn ${categoryFilter === "안내" ? "active" : ""}`}
            onClick={() => setCategoryFilter("안내")}
          >
            안내
          </button>
          <button 
            className={`notice-cat-btn ${categoryFilter === "이벤트" ? "active" : ""}`}
            onClick={() => setCategoryFilter("이벤트")}
          >
            이벤트
          </button>
        </div>

        <div className="notice-search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="공지 제목 또는 본문 검색..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-control notice-search-input"
          />
        </div>
      </div>

      {/* 공지사항 목록 */}
      {loading ? (
        <div className="notice-loading">공지사항을 안전하게 불러오는 중입니다...</div>
      ) : sortedNotices.length === 0 ? (
        <div className="notice-empty-state card">
          <p>등록된 공지사항이 없습니다.</p>
        </div>
      ) : (
        <div className="notice-cards-list">
          {sortedNotices.map((notice) => (
            <div 
              key={notice.id} 
              className={`notice-card-row ${notice.isPinned ? "pinned" : ""}`}
              onClick={() => setSelectedNotice(notice)}
            >
              <div className="notice-row-left">
                <span className="notice-num-tag">
                  {notice.isPinned ? <Pin size={16} fill="currentColor" className="icon-pin" /> : notice.id}
                </span>
                
                <div className="notice-row-info">
                  <div className="notice-row-title-bar">
                    <span className={`badge ${notice.isPinned ? 'badge-danger' : 'badge-primary'} row-badge`}>
                      {notice.category || '공지'}
                    </span>
                    <h3 className="row-title">{notice.title}</h3>
                  </div>
                  <p className="row-preview">{notice.content.substring(0, 100)}...</p>
                </div>
              </div>

              <div className="notice-row-right">
                <div className="notice-row-meta">
                  <span className="notice-row-date">
                    {formatDate(notice.createAt)}
                  </span>
                  <div className="meta-views">
                    <Eye size={12} />
                    <span>{notice.views || 0}</span>
                  </div>
                </div>
                <ChevronRight size={20} className="row-arrow" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NoticeList;