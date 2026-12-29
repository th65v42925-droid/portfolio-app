import React, { useState } from 'react';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  FolderPlus,
  Download,
  Search,
  Share2,
  Send
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PostDetailPage({ postId }) {
  const {
    posts,
    users,
    boards,
    currentUser,
    pushView,
    goBack,
    toggleLikePost,
    addComment,
    downloadPostImage,
    setBoardPickerPostId,
    setSharePostId,
    switchTab
  } = useApp();

  const [commentText, setCommentText] = useState('');
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="modal-page" role="dialog" aria-modal="true" aria-label="作品詳情">
        <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <button type="button" onClick={goBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}>
            <ArrowLeft size={18} />
            <span>退出</span>
          </button>
        </header>
        <div style={{ padding: 24, color: 'var(--text-secondary)' }}>找不到此作品</div>
      </div>
    );
  }

  const author = users.find((u) => u.id === post.authorId);
  const hasLiked = (post.likedBy || []).includes(currentUser?.id);
  const isSavedInAnyBoard = boards.some(
    (b) => b.ownerId === currentUser?.id && b.postIds.includes(post.id)
  );

  const handleSearchSimilar = () => {
    const keyword = post.tags?.[0] || post.title;
    goBack();
    switchTab('search', { searchTag: keyword });
  };

  const handleSendComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className="modal-page" role="dialog" aria-modal="true" aria-label="作品詳情">
      <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={goBack}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}
        >
          <ArrowLeft size={18} />
          <span>退出</span>
        </button>

        <button
          type="button"
          onClick={() => pushView({ type: 'userProfile', userId: post.authorId })}
          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span
            className="pin-avatar"
            style={{ backgroundColor: author?.avatarColor || '#32323A' }}
          >
            {author?.avatarInitials || post.authorId.slice(0, 2).toUpperCase()}
          </span>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{post.authorId}</span>
        </button>

        <button
          type="button"
          onClick={() => setBoardPickerPostId(post.id)}
          style={{
            padding: '6px 12px',
            borderRadius: 'var(--radius-pill)',
            background: isSavedInAnyBoard ? 'var(--bg-card)' : 'var(--accent-red)',
            color: isSavedInAnyBoard ? 'var(--text-primary)' : '#FFFFFF',
            border: isSavedInAnyBoard ? '1px solid var(--border-strong)' : 'none',
            fontSize: 12,
            fontWeight: 600
          }}
        >
          {isSavedInAnyBoard ? '已收藏' : '放入圖板'}
        </button>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px 24px' }}>
        <img
          src={post.imageUrl}
          alt={post.title}
          style={{
            width: '100%',
            borderRadius: 'var(--radius-card)',
            display: 'block',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)'
          }}
        />

        {/* 互動操作列：按讚、放入圖板、下載、搜尋圖片、分享 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 14,
            paddingBottom: 14,
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => toggleLikePost(post.id)}
              aria-label="按讚"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 12px',
                borderRadius: 'var(--radius-pill)',
                background: hasLiked ? 'var(--accent-red-soft)' : 'var(--bg-card)',
                border: `1px solid ${hasLiked ? 'var(--accent-red)' : 'var(--border-subtle)'}`,
                color: hasLiked ? 'var(--accent-red)' : 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 600
              }}
            >
              <Heart size={15} fill={hasLiked ? 'currentColor' : 'none'} />
              <span>{post.likes}</span>
            </button>

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-secondary)' }}>
              <MessageCircle size={15} />
              {(post.comments || []).length}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="icon-btn"
              aria-label="放入圖板"
              title="放入或建立圖板"
              onClick={() => setBoardPickerPostId(post.id)}
            >
              <FolderPlus size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="搜尋圖片"
              title="搜尋圖片"
              onClick={handleSearchSimilar}
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="下載圖片"
              title="下載圖片"
              onClick={() => downloadPostImage(post)}
            >
              <Download size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="分享圖片"
              title="分享圖片"
              onClick={() => setSharePostId(post.id)}
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>

        {/* 作品標題、內文、#Hashtag */}
        <div style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <h1 style={{ fontSize: 18, fontWeight: 700 }}>{post.title}</h1>
            {!post.isPublic && (
              <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 999, background: 'var(--bg-card)', color: 'var(--text-secondary)' }}>
                私人
              </span>
            )}
          </div>
          {post.description && (
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 }}>{post.description}</p>
          )}
          {post.tags?.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
              {post.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="tag-chip"
                  onClick={() => {
                    goBack();
                    switchTab('search', { searchTag: tag });
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 留言區 */}
        <section style={{ marginTop: 22 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>
            留言 ({(post.comments || []).length})
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(post.comments || []).length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>還沒有留言，搶先分享你的想法吧！</p>
            ) : (
              post.comments.map((c) => (
                <div
                  key={c.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.authorId}</span>
                    <span>{c.createdAt}</span>
                  </div>
                  <p style={{ fontSize: 13, marginTop: 4 }}>{c.text}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* 底部留言輸入列 */}
      <form
        onSubmit={handleSendComment}
        style={{
          padding: '10px 16px',
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)',
          display: 'flex',
          gap: 8,
          alignItems: 'center'
        }}
      >
        <input
          className="text-input"
          placeholder="寫下留言或給創作者的回饋..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 'var(--radius-pill)' }}
        />
        <button
          type="submit"
          aria-label="送出留言"
          style={{
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-pill)',
            background: 'var(--accent-red)',
            color: '#FFFFFF',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
