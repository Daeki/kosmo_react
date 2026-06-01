import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, AlertTriangle } from 'lucide-react';
import './NoticeList.css';

function NoticeWrite() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('안내');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [imageText, setImageText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 모두 작성해 주세요.');
      return;
    }

    // 백엔드 DB 저장 전용 데이터 세팅
    const noticeData = {
      title: isPinned ? `📌 ${title}` : title,
      content: content
    };

    // 실시간 DB 저장 API 호출
    fetch("http://localhost:8080/notice/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(noticeData)
    })
    .then(r => {
      if (!r.ok) {
        throw new Error("서버에서 공지사항을 등록하지 못했습니다.");
      }
      return r.json();
    })
    .then(data => {
      alert('신규 공지사항이 성공적으로 등록되었습니다.');
      navigate('/notice');
    })
    .catch(err => {
      console.error("DB 등록 실패 오류:", err);
      alert(`공지사항 등록에 실패했습니다.\n사유: 서버 연결 상태 및 데이터 형식을 확인해 주세요. (${err.message})`);
      // 로컬스토리지를 쓰지 않으므로 글 작성 내용은 잃어버리지 않게 폼 페이지에 그대로 머무르게 합니다.
    });
  };

  return (
    <div className="notice-container fade-in">
      {/* 뒤로가기 버튼 */}
      <button className="btn btn-outline btn-sm back-to-list-btn" onClick={() => navigate('/notice')}>
        <ArrowLeft size={16} />
        <span>공지 목록으로</span>
      </button>

      {/* 공지 등록 폼 카드 */}
      <div className="notice-write-card card">
        <div className="write-card-header">
          <h3>신규 공지사항 등록</h3>
          <p>매장의 공지글, 신상 빵 이벤트, 매장 안내 사항을 업로드할 수 있습니다.</p>
        </div>

        <form onSubmit={handleSubmit} className="notice-write-form">
          <div className="write-form-row">
            <div className="form-group flex-1">
              <label>분류</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="form-control"
              >
                <option value="안내">안내</option>
                <option value="이벤트">이벤트</option>
              </select>
            </div>

            {/* 중요 공지 고정 체크박스 */}
            <div className="form-group-checkbox align-self-end">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="checkbox-input"
                />
                <span>중요 공지로 고정 (목록 최상단에 배치)</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>공지 제목</label>
            <input 
              type="text" 
              placeholder="공지사항 제목을 입력해 주세요."
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>공지 본문 내용</label>
            <textarea 
              rows="10" 
              placeholder="고객 여러분께 전달할 상세 내용을 입력해 주세요. (줄바꿈이 자동 반영됩니다)"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="form-control notice-textarea"
            />
          </div>

          <div className="form-group">
            <label>배너 빵 비주얼 설명 (선택 사항)</label>
            <input 
              type="text" 
              placeholder="예: '신선한 무화과와 갓 구운 바게트식 식빵 연출 이미지'"
              value={imageText}
              onChange={(e) => setImageText(e.target.value)}
              className="form-control"
            />
            <p className="field-tip">
              * 입력 시 상세글 하단에 시각적 일러스트 가이드 박스 폼이 활성화됩니다.
            </p>
          </div>

          <div className="write-warning-box">
            <AlertTriangle size={18} />
            <p>공지사항을 업로드하면 즉시 고객용 페이지에 고지됩니다. 신중하게 작성해 주세요.</p>
          </div>

          <div className="write-actions-row">
            <button type="button" className="btn btn-outline" onClick={() => navigate('/notice')}>
              작성 취소
            </button>
            <button type="submit" className="btn btn-primary flex-1">
              <Save size={18} />
              <span>공지 게시하기</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoticeWrite;
