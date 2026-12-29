import React, { useRef, useState } from 'react';
import { ArrowLeft, Pin, Trash2, Image as ImageIcon, Send, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CommunityDetailPage({ communityId }) {
  const {
    currentUser,
    communities,
    posts,
    joinCommunity,
    togglePinCommunity,
    deleteCommunity,
    sendCommunityMessage,
    pushView,
    goBack
  } = useApp();

  const [text, setText] = useState('');
  const [showImagePicker, setShowImagePicker] = useState(false);
  const fileInputRef = useRef(null);

  const community = communities.find((c) => c.id === communityId);

  if (!community) {
    return (
      <div className="modal-page" role="dialog" aria-modal="true" aria-label="社群詳情">
        <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <button type="button" onClick={goBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}>
            <ArrowLeft size={18} />
            <span>退出</span>
          </button>
        </header>
        <div style={{ padding: 24, color: 'var(--text-secondary)' }}>找不到此社群</div>
      </div>
    );
  }

  const isOwner = community.ownerId === currentUser?.id;
  const isMember = (community.memberIds || []).includes(currentUser?.id);
  const isPinned = (community.pinnedBy || []).includes(currentUser?.id);

  const handleSendText = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendCommunityMessage(community.id, { text });
    setText('');
  };

  const handleSendPostImage = (post) => {
    sendCommunityMessage(community.id, {
      text: `分享了作品「${post.title}」`,
      imageUrl: post.imageUrl,
      postId: post.id
    });
    setShowImagePicker(false);
  };

  const handleLocalUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        sendCommunityMessage(community.id, {
          text: '傳送了一張圖片',
          imageUrl: reader.result
        });
        setShowImagePicker(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="modal-page" role="dialog" aria-modal="true" aria-label={community.name}>
      <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={goBack}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}
        >
          <ArrowLeft size={18} />
          <span>退出</span>
        </button>

        <div style={{ textAlign: 'center', minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {community.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
            {community.membersCount} 位成員
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label={isPinned ? '取消釘選' : '釘選社群'}
            onClick={() => togglePinCommunity(community.id)}
            style={{ color: isPinned ? 'var(--accent-red)' : 'var(--text-secondary)' }}
          >
            <Pin size={17} />
          </button>
          {isOwner && (
            <button
              type="button"
              className="icon-btn"
              aria-label="刪除社群"
              onClick={() => {
                if (deleteCommunity(community.id)) goBack();
              }}
              style={{ color: 'var(--accent-red)' }}
            >
              <Trash2 size={17} />
            </button>
          )}
        </div>
      </header>

      <div style={{ padding: '10px 16px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', fontSize: 12, color: 'var(--text-secondary)' }}>
        {community.description}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {(community.messages || []).length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', marginTop: 24 }}>
            目前尚無對話，傳送第一則訊息或作品圖片吧！
          </p>
        ) : (
          community.messages.map((m) => {
            const isMine = m.authorId === currentUser?.id;
            return (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isMine ? 'flex-end' : 'flex-start'
                }}
              >
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
                  {m.authorId} · {m.createdAt}
                </span>
                <div
                  style={{
                    maxWidth: '78%',
                    padding: '10px 12px',
                    borderRadius: 14,
                    background: isMine ? 'var(--accent-red-soft)' : 'var(--bg-card)',
                    border: `1px solid ${isMine ? 'rgba(239, 68, 68, 0.35)' : 'var(--border-subtle)'}`
                  }}
                >
                  {m.text && <p style={{ fontSize: 13 }}>{m.text}</p>}
                  {m.imageUrl && (
                    <img
                      src={m.imageUrl}
                      alt="社群分享圖片"
                      onClick={() => {
                        if (m.postId) pushView({ type: 'postDetail', postId: m.postId });
                      }}
                      style={{
                        width: '100%',
                        maxWidth: 210,
                        borderRadius: 10,
                        marginTop: m.text ? 8 : 0,
                        display: 'block',
                        cursor: m.postId ? 'pointer' : 'default'
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {!isMember ? (
        <div style={{ padding: 16, borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
          <button type="button" className="btn-primary" style={{ marginTop: 0 }} onClick={() => joinCommunity(community.id)}>
            加入「{community.name}」以開始聊天與傳圖
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSendText}
          style={{
            padding: '10px 14px',
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-surface)',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
        >
          <button
            type="button"
            className="icon-btn"
            aria-label="傳送圖片至社群"
            onClick={() => setShowImagePicker(true)}
            style={{ background: 'var(--bg-card)' }}
          >
            <ImageIcon size={18} />
          </button>
          <input
            className="text-input"
            placeholder="在群內聊天..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ padding: '10px 14px', borderRadius: 'var(--radius-pill)' }}
          />
          <button
            type="submit"
            aria-label="發送訊息"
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
      )}

      {showImagePicker && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background: 'var(--bg-overlay)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center'
          }}
          onClick={() => setShowImagePicker(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="選擇要傳送至社群的圖片"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 430,
              background: 'var(--bg-surface)',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              border: '1px solid var(--border-strong)',
              padding: '16px 16px 28px',
              maxHeight: '65dvh',
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>傳送圖片至「{community.name}」</h3>
              <button type="button" onClick={() => setShowImagePicker(false)} aria-label="關閉">
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <Upload size={16} />
              <span>從裝置選擇圖片上傳</span>
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLocalUpload} />

            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>或點選作品直接傳送：</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, overflowY: 'auto' }}>
              {posts.filter((p) => p.isPublic).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSendPostImage(p)}
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    aspectRatio: '1 / 1'
                  }}
                >
                  <img src={p.imageUrl} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
