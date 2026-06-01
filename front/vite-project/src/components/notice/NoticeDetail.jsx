import { useState } from 'react';
import { ArrowLeft, User, Calendar, Eye, Send, MessageSquare } from 'lucide-react';
import './NoticeList.css';

function NoticeDetail({ notice, onBack }) {
  // 모의 댓글 데이터
  const [comments, setComments] = useState([
    { id: 1, author: '크림 단팥빵', content: '이번 신상 식빵 출시일 맞춰서 꼭 사러 갈게요! 기대됩니다.', date: '2026-05-28' },
    { id: 2, author: '모닝커피', content: '우유 식빵은 매일 먹어도 안 질리고 정말 촉촉해서 인생 식빵이에요.', date: '2026-05-27' }
  ]);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const commentObj = {
      id: Date.now(),
      author: '손님 (나)',
      content: newComment,
      date: new Date().toISOString().split('T')[0]
    };
    
    setComments([...comments, commentObj]);
    setNewComment('');
  };

  return (
    <div className="notice-detail-view fade-in">
      {/* 뒤로 가기 */}
      <button className="btn btn-outline btn-sm back-to-list-btn" onClick={onBack}>
        <ArrowLeft size={16} />
        <span>목록으로 돌아가기</span>
      </button>

      {/* 공지 상세 정보 카드 */}
      <article className="notice-detail-card card">
        <header className="detail-header">
          <div className="detail-category-badge">
            <span className={`badge ${notice.isPinned ? 'badge-danger' : 'badge-primary'}`}>
              {notice.isPinned ? '중요 공지' : notice.category || '공지사항'}
            </span>
          </div>
          
          <h2 className="detail-title">{notice.title}</h2>
          
          <div className="detail-meta">
            <div className="meta-item">
              <User size={14} />
              <span>{notice.author || '관리자'}</span>
            </div>
            <div className="meta-item">
              <Calendar size={14} />
              <span>
                {notice.createAt 
                  ? new Date(notice.createAt).toLocaleDateString('ko-KR', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit'
                    })
                  : '-'}
              </span>
            </div>
            <div className="meta-item">
              <Eye size={14} />
              <span>조회수 {notice.views || 254}</span>
            </div>
          </div>
        </header>

        {/* 공지 본문 내용 */}
        <section className="detail-content">
          <p className="detail-text-paragraph">{notice.content}</p>
          
          {notice.imageText && (
            <div className="detail-image-mockup">
              <span className="image-mock-emoji">🍞✨</span>
              <p>{notice.imageText}</p>
            </div>
          )}
        </section>

        {/* 댓글 영역 */}
        <section className="detail-comments-section">
          <h3 className="comments-title">
            <MessageSquare size={18} />
            <span>댓글 ({comments.length})</span>
          </h3>

          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <div className="comment-avatar">
                  {comment.author[0]}
                </div>
                <div className="comment-body">
                  <div className="comment-header-row">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-date">{comment.date}</span>
                  </div>
                  <p className="comment-content-text">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 댓글 작성 폼 */}
          <form onSubmit={handleAddComment} className="comment-write-form">
            <input 
              type="text" 
              placeholder="따뜻한 댓글을 남겨주세요." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="form-control comment-input"
            />
            <button type="submit" className="btn btn-primary comment-submit-btn">
              <Send size={16} />
            </button>
          </form>
        </section>
      </article>
    </div>
  );
}

export default NoticeDetail;
