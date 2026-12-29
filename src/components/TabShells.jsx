import React, { useState } from 'react';
import { Search, Camera, Plus, Pin, Settings, LogOut, Pencil, Sun, Moon, Folder } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MasonryGrid from './MasonryGrid';

export function SearchPageShell({ initialTag }) {
  const { posts } = useApp();
  const [query, setQuery] = useState(initialTag || '');

  const historyTags = ['#黑長直', '#日系插畫', '#角色設計', '#背景練習', '#排版參考', '#透視構圖', '#光影參考'];

  const filteredPosts = query.trim()
    ? posts.filter(
        (p) =>
          p.isPublic &&
          (p.title.includes(query.trim()) ||
            p.tags.some((t) => t.toLowerCase().includes(query.trim().toLowerCase())))
      )
    : [];

  return (
    <div className="page-content" style={{ padding: '16px 16px 88px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-pill)',
          padding: '10px 16px',
          marginBottom: 20
        }}
      >
        <Search size={18} color="var(--text-muted)" />
        <input
          className="text-input"
          style={{ padding: 0, border: 'none', background: 'transparent' }}
          placeholder="搜尋關鍵字或 #標籤..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Camera size={18} color="var(--text-muted)" aria-hidden="true" />
      </div>

      {query.trim() ? (
        <div>
          <div className="section-header">
            <h2 className="section-title">搜尋結果：{query}</h2>
            <span className="section-dot" />
          </div>
          <MasonryGrid posts={filteredPosts} />
        </div>
      ) : (
        <div>
          <div className="section-header">
            <h2 className="section-title">搜尋紀錄</h2>
            <span className="section-dot" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {historyTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: 14,
                  fontWeight: 500
                }}
              >
                <span>{tag}</span>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: '#2B2B33'
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function CommunityPageShell() {
  const { showToast } = useApp();
  const pinned = [
    { name: '設計交流群', meta: '128 位成員 · 剛才：新作品發布', unread: true },
    { name: '電繪練習社', meta: '84 位成員 · 10 分鐘前', unread: false }
  ];
  const all = [
    { name: '技藝競賽討論區', meta: '45 位成員 · 2 小時前', unread: true },
    { name: '插畫靈感庫', meta: '156 位成員 · 3 小時前', unread: false },
    { name: '高職設計群聯誼', meta: '72 位成員 · 昨天', unread: false }
  ];

  const renderRow = (c, isPinned) => (
    <button
      key={c.name}
      type="button"
      onClick={() => showToast(`「${c.name}」聊天與傳圖將於 Phase 4 開放`)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '12px 14px',
        borderRadius: 'var(--radius-md)',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        textAlign: 'left'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ width: 40, height: 40, borderRadius: 9999, background: '#2E2E36', flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{c.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.meta}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {isPinned && <Pin size={14} color="var(--text-secondary)" />}
        {c.unread && <span style={{ width: 7, height: 7, borderRadius: 9999, background: 'var(--accent-red)' }} />}
      </div>
    </button>
  );

  return (
    <div className="page-content">
      <header className="top-bar">
        <span className="brand-title">社群</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className="icon-btn" aria-label="建立社群" onClick={() => showToast('建立社群將於 Phase 4 開放')}>
            <Plus size={20} />
          </button>
          <button type="button" className="icon-btn" aria-label="搜尋社群" onClick={() => showToast('搜尋社群將於 Phase 4 開放')}>
            <Search size={19} />
          </button>
        </div>
      </header>

      <div className="section-block">
        <div className="section-header">
          <h2 className="section-title">已釘選</h2>
          <Pin size={14} color="var(--accent-red)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pinned.map((c) => renderRow(c, true))}
        </div>
      </div>

      <div className="section-block">
        <div className="section-header">
          <h2 className="section-title">所有社群</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {all.map((c) => renderRow(c, false))}
        </div>
      </div>
    </div>
  );
}

export function ProfilePageShell() {
  const { currentUser, posts, boards, theme, toggleTheme, logout, showToast, createBoard } = useApp();
  const [showSettings, setShowSettings] = useState(false);
  const [profileTab, setProfileTab] = useState('works'); // 'works' | 'boards'
  const [selectedBoardId, setSelectedBoardId] = useState(null);
  const [newBoardName, setNewBoardName] = useState('');

  const myPosts = posts.filter((p) => p.authorId === currentUser?.id);
  const myBoards = boards.filter((b) => b.ownerId === currentUser?.id);
  const activeBoard = myBoards.find((b) => b.id === selectedBoardId) || null;
  const activeBoardPosts = activeBoard ? posts.filter((p) => activeBoard.postIds.includes(p.id)) : [];

  return (
    <div className="page-content">
      <header className="top-bar">
        <span className="brand-title">個人資料</span>
        <button
          type="button"
          className="icon-btn"
          aria-label="帳號設定"
          onClick={() => setShowSettings((prev) => !prev)}
        >
          <Settings size={20} />
        </button>
      </header>

      {showSettings && (
        <div
          style={{
            margin: '0 16px 14px',
            padding: 12,
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              外觀模式（目前：{theme === 'dark' ? '深色' : '淺色'}）
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                fontSize: 13,
                fontWeight: 600
              }}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              {theme === 'dark' ? '切換淺色' : '切換深色'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              目前登入：{currentUser?.id}
            </span>
            <button
              type="button"
              onClick={logout}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-red-soft)',
                color: 'var(--accent-red)',
                fontSize: 13,
                fontWeight: 600
              }}
            >
              <LogOut size={14} />
              登出
            </button>
          </div>
        </div>
      )}

      <div style={{ padding: '8px 16px 16px', display: 'flex', gap: 16, alignItems: 'center' }}>
        <div
          style={{
            width: 78,
            height: 78,
            borderRadius: 9999,
            background: currentUser?.avatarColor || '#3B3B44',
            border: '2px solid var(--border-strong)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            fontWeight: 700,
            flexShrink: 0
          }}
        >
          {currentUser?.avatarInitials}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>
              {currentUser?.id}
            </span>
            <button
              type="button"
              aria-label="修改 ID"
              onClick={() => showToast('修改 ID 確認彈窗將於 Phase 5 開放')}
              style={{ color: 'var(--text-secondary)' }}
            >
              <Pencil size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => showToast('完整個人資料編輯將於 Phase 5 開放')}
            style={{
              marginTop: 6,
              padding: '4px 12px',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              fontSize: 12,
              color: 'var(--text-secondary)'
            }}
          >
            編輯個人資料
          </button>

          <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>追蹤</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{currentUser?.followersCount ?? 0}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>瀏覽</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{currentUser?.viewsCount ?? '0'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>按讚</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{currentUser?.likesCount ?? 0}</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, padding: '0 16px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={() => { setProfileTab('works'); setSelectedBoardId(null); }}
          style={{
            fontSize: 15,
            fontWeight: profileTab === 'works' ? 700 : 500,
            color: profileTab === 'works' ? 'var(--text-primary)' : 'var(--text-secondary)',
            paddingBottom: 10,
            borderBottom: profileTab === 'works' ? '2.5px solid var(--accent-red)' : '2.5px solid transparent'
          }}
        >
          我的作品
        </button>
        <button
          type="button"
          onClick={() => setProfileTab('boards')}
          style={{
            fontSize: 15,
            fontWeight: profileTab === 'boards' ? 700 : 500,
            color: profileTab === 'boards' ? 'var(--text-primary)' : 'var(--text-secondary)',
            paddingBottom: 10,
            borderBottom: profileTab === 'boards' ? '2.5px solid var(--accent-red)' : '2.5px solid transparent'
          }}
        >
          收藏圖板 ({myBoards.length})
        </button>
      </div>

      <div className="section-block" style={{ paddingTop: 14 }}>
        {profileTab === 'works' ? (
          <MasonryGrid posts={myPosts} />
        ) : activeBoard ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <button
                type="button"
                onClick={() => setSelectedBoardId(null)}
                style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-red)' }}
              >
                ← 返回所有圖板
              </button>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{activeBoard.name}</span>
            </div>
            <MasonryGrid posts={activeBoardPosts} />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newBoardName.trim()) return;
                createBoard(newBoardName);
                setNewBoardName('');
              }}
              style={{ display: 'flex', gap: 8 }}
            >
              <input
                className="text-input"
                placeholder="輸入名稱以建立新圖板..."
                value={newBoardName}
                onChange={(e) => setNewBoardName(e.target.value)}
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
                  whiteSpace: 'nowrap'
                }}
              >
                建立圖板
              </button>
            </form>

            {myBoards.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBoardId(b.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Folder size={18} color="var(--accent-red)" />
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{b.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{b.postIds.length} 件收藏作品</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
