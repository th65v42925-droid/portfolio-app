import React, { useState } from 'react';
import { Plus, Search, Pin, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CommunityPage() {
  const {
    currentUser,
    communities,
    createCommunity,
    deleteCommunity,
    joinCommunity,
    togglePinCommunity,
    markCommunityRead,
    pushView
  } = useApp();

  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filtered = communities.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q);
  });

  const pinnedList = filtered.filter((c) => (c.pinnedBy || []).includes(currentUser?.id));
  const otherList = filtered.filter((c) => !(c.pinnedBy || []).includes(currentUser?.id));

  const handleOpenCommunity = (c) => {
    markCommunityRead(c.id);
    pushView({ type: 'communityDetail', communityId: c.id });
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = createCommunity({ name: newName, description: newDesc });
    setNewName('');
    setNewDesc('');
    setShowCreateModal(false);
    if (created) {
      pushView({ type: 'communityDetail', communityId: created.id });
    }
  };

  const renderRow = (c, isPinned) => {
    const isOwner = c.ownerId === currentUser?.id;
    const isMember = (c.memberIds || []).includes(currentUser?.id);

    return (
      <div
        key={c.id}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          gap: 10
        }}
      >
        <button
          type="button"
          onClick={() => handleOpenCommunity(c)}
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            textAlign: 'left'
          }}
        >
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: 9999,
              background: 'var(--bg-card-hover)',
              border: '1px solid var(--border-subtle)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0
            }}
          >
            {c.name.slice(0, 2)}
          </span>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.name}
              </span>
              {isOwner && (
                <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 999, background: 'var(--accent-red-soft)', color: 'var(--accent-red)', fontWeight: 600 }}>
                  群主
                </span>
              )}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {c.membersCount} 位成員 · {c.lastActivity}
            </div>
          </div>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {!isMember && (
            <button
              type="button"
              onClick={() => joinCommunity(c.id)}
              style={{
                padding: '5px 10px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-red)',
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 600
              }}
            >
              加入
            </button>
          )}

          <button
            type="button"
            aria-label={isPinned ? '取消釘選' : '釘選社群'}
            onClick={() => togglePinCommunity(c.id)}
            style={{
              width: 30,
              height: 30,
              borderRadius: 9999,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isPinned ? 'var(--accent-red)' : 'var(--text-muted)'
            }}
          >
            <Pin size={15} />
          </button>

          {isOwner && (
            <button
              type="button"
              aria-label={`刪除社群 ${c.name}`}
              onClick={() => setConfirmDeleteId(c.id)}
              style={{
                width: 30,
                height: 30,
                borderRadius: 9999,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)'
              }}
            >
              <Trash2 size={15} />
            </button>
          )}

          {c.unread && (
            <span
              aria-label="未讀社群訊息"
              style={{ width: 7, height: 7, borderRadius: 9999, background: 'var(--accent-red)' }}
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="page-content">
      <header className="top-bar">
        <span className="brand-title">社群</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label="建立社群"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus size={20} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="搜尋社群"
            onClick={() => {
              setShowSearch((v) => !v);
              if (showSearch) setSearchQuery('');
            }}
          >
            <Search size={19} />
          </button>
        </div>
      </header>

      {showSearch && (
        <div style={{ padding: '0 16px 12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-pill)',
              padding: '8px 14px'
            }}
          >
            <Search size={16} color="var(--text-muted)" />
            <input
              className="text-input"
              style={{ padding: 0, border: 'none', background: 'transparent' }}
              placeholder="搜尋社群名稱或主題..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} aria-label="清除">
                <X size={15} color="var(--text-secondary)" />
              </button>
            )}
          </div>
        </div>
      )}

      {pinnedList.length > 0 && (
        <div className="section-block">
          <div className="section-header">
            <h2 className="section-title">已釘選</h2>
            <Pin size={14} color="var(--accent-red)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pinnedList.map((c) => renderRow(c, true))}
          </div>
        </div>
      )}

      <div className="section-block">
        <div className="section-header">
          <h2 className="section-title">所有社群</h2>
        </div>
        {otherList.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>沒有符合的社群</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {otherList.map((c) => renderRow(c, false))}
          </div>
        )}
      </div>

      {/* 建立社群彈窗 */}
      {showCreateModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'var(--bg-overlay)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20
          }}
          onClick={() => setShowCreateModal(false)}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-label="建立社群"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreate}
            style={{
              width: '100%',
              maxWidth: 380,
              background: 'var(--bg-surface)',
              borderRadius: 16,
              border: '1px solid var(--border-strong)',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>建立新社群</h3>
              <button type="button" onClick={() => setShowCreateModal(false)} aria-label="關閉">
                <X size={18} />
              </button>
            </div>
            <input
              className="text-input"
              placeholder="社群名稱（例如：水彩寫生社）"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              autoFocus
            />
            <textarea
              className="text-input"
              rows={3}
              placeholder="社群簡介（選填）"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              建立並進入社群
            </button>
          </form>
        </div>
      )}

      {/* 群主刪除確認彈窗 */}
      {confirmDeleteId && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background: 'var(--bg-overlay)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20
          }}
          onClick={() => setConfirmDeleteId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="確認刪除社群"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 340,
              background: 'var(--bg-surface)',
              borderRadius: 16,
              border: '1px solid var(--border-strong)',
              padding: 20
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>確定要刪除這個社群嗎？</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
              刪除後群內聊天紀錄將一併移除，此操作無法復原。
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button type="button" className="btn-secondary" onClick={() => setConfirmDeleteId(null)}>
                取消
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ marginTop: 0 }}
                onClick={() => {
                  deleteCommunity(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
              >
                確認刪除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
