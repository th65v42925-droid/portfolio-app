import React, { useState } from 'react';
import { X, Plus, Check, Copy, Share2, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BoardPickerModal() {
  const {
    currentUser,
    boards,
    boardPickerPostId,
    setBoardPickerPostId,
    createBoard,
    togglePostInBoard
  } = useApp();
  const [newName, setNewName] = useState('');

  if (!boardPickerPostId) return null;
  const myBoards = boards.filter((b) => b.ownerId === currentUser?.id);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = createBoard(newName);
    if (created) {
      togglePostInBoard(created.id, boardPickerPostId);
      setNewName('');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'var(--bg-overlay)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center'
      }}
      onClick={() => setBoardPickerPostId(null)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="選擇或建立圖板"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 430,
          background: 'var(--bg-surface)',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          border: '1px solid var(--border-strong)',
          padding: '16px 16px 28px',
          animation: 'slideUp 220ms var(--ease-spring)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>放入圖板</h3>
          <button type="button" className="icon-btn" aria-label="關閉" onClick={() => setBoardPickerPostId(null)}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleCreate} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <input
            className="text-input"
            placeholder="建立新圖板名稱..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button
            type="submit"
            style={{
              padding: '0 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--accent-red)',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              whiteSpace: 'nowrap'
            }}
          >
            <Plus size={14} /> 建立
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 240, overflowY: 'auto' }}>
          {myBoards.map((b) => {
            const saved = b.postIds.includes(boardPickerPostId);
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => togglePostInBoard(b.id, boardPickerPostId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: saved ? 'var(--accent-red-soft)' : 'var(--bg-card)',
                  border: `1px solid ${saved ? 'var(--accent-red)' : 'var(--border-subtle)'}`,
                  textAlign: 'left'
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{b.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{b.postIds.length} 件作品</div>
                </div>
                {saved && <Check size={18} color="var(--accent-red)" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ShareModal() {
  const {
    currentUser,
    posts,
    communities,
    sharePostId,
    setSharePostId,
    sendCommunityMessage,
    pushView,
    showToast
  } = useApp();
  const [pickCommunity, setPickCommunity] = useState(false);

  if (!sharePostId) return null;
  const post = posts.find((p) => p.id === sharePostId);
  const shareUrl = `${window.location.origin}/#post/${sharePostId}`;
  const myCommunities = communities.filter((c) => (c.memberIds || []).includes(currentUser?.id));

  const closeModal = () => {
    setPickCommunity(false);
    setSharePostId(null);
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    showToast('已複製作品連結');
    closeModal();
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title || 'Portfolio 作品分享',
          text: post?.description || '來看看這件設計作品',
          url: shareUrl
        });
      } catch {
        // cancelled
      }
    } else {
      handleCopy();
      return;
    }
    closeModal();
  };

  const handleSendToCommunity = (community) => {
    if (!post) return;
    sendCommunityMessage(community.id, {
      text: `分享了作品「${post.title}」`,
      imageUrl: post.imageUrl,
      postId: post.id
    });
    closeModal();
    showToast(`已傳送至「${community.name}」`);
    pushView({ type: 'communityDetail', communityId: community.id });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'var(--bg-overlay)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center'
      }}
      onClick={closeModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="分享作品"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 430,
          background: 'var(--bg-surface)',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          border: '1px solid var(--border-strong)',
          padding: '16px 16px 28px',
          animation: 'slideUp 220ms var(--ease-spring)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>
            {pickCommunity ? '選擇要傳送的社群' : '分享作品'}
          </h3>
          <button type="button" className="icon-btn" aria-label="關閉" onClick={closeModal}>
            <X size={18} />
          </button>
        </div>

        {pickCommunity ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 240, overflowY: 'auto' }}>
            {myCommunities.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>你尚未加入任何社群</p>
            ) : (
              myCommunities.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSendToCommunity(c)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 14,
                    fontWeight: 600
                  }}
                >
                  <span>{c.name}</span>
                  <span style={{ fontSize: 12, color: 'var(--accent-red)' }}>傳送</span>
                </button>
              ))
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                fontSize: 14,
                fontWeight: 500
              }}
            >
              <Copy size={18} />
              <span>複製作品連結</span>
            </button>

            <button
              type="button"
              onClick={() => setPickCommunity(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                fontSize: 14,
                fontWeight: 500
              }}
            >
              <Users size={18} />
              <span>傳送圖片至設計社群</span>
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                fontSize: 14,
                fontWeight: 500
              }}
            >
              <Share2 size={18} />
              <span>呼叫系統分享面板</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
