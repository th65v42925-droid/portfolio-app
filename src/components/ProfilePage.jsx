import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Settings,
  LogOut,
  Pencil,
  Sun,
  Moon,
  Folder,
  Download,
  UserPlus,
  UserCheck,
  Users,
  Upload,
  X,
  Maximize2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import MasonryGrid from './MasonryGrid';

function AvatarCircle({ user, size = 78, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`檢視 ${user?.id} 的頭像`}
      style={{
        width: size,
        height: size,
        borderRadius: 9999,
        background: user?.avatarColor || '#3B3B44',
        border: '2px solid var(--border-strong)',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size > 50 ? 22 : 14,
        fontWeight: 700,
        color: '#F5F5F7',
        flexShrink: 0,
        position: 'relative'
      }}
    >
      {user?.avatarUrl ? (
        <img src={user.avatarUrl} alt={user.id} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        user?.avatarInitials || user?.id?.slice(0, 2).toUpperCase()
      )}
    </button>
  );
}

export default function ProfilePage({ targetUserId }) {
  const {
    users,
    currentUser,
    posts,
    boards,
    communities,
    theme,
    toggleTheme,
    logout,
    createBoard,
    updateMyId,
    updateMyAvatar,
    toggleFollowUser,
    inviteUserToCommunity,
    pushView,
    goBack,
    showToast
  } = useApp();

  const isSelf = !targetUserId || targetUserId === currentUser?.id;
  const profileUser = isSelf ? currentUser : users.find((u) => u.id === targetUserId);

  const [showSettings, setShowSettings] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('works'); // 'works' | 'boards' | 'groups'
  const [selectedBoardId, setSelectedBoardId] = useState(null);
  const [newBoardName, setNewBoardName] = useState('');

  // Modals
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showEditIdInput, setShowEditIdInput] = useState(false);
  const [draftId, setDraftId] = useState('');
  const [confirmIdChange, setConfirmIdChange] = useState(null); // string | null (triggers 是/否 dialog)
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);

  const avatarInputRef = useRef(null);

  if (!profileUser) {
    return (
      <div className="modal-page" role="dialog" aria-modal="true" aria-label="個人資料">
        <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <button type="button" onClick={goBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}>
            <ArrowLeft size={18} />
            <span>退出</span>
          </button>
        </header>
        <div style={{ padding: 24, color: 'var(--text-secondary)' }}>找不到此創作者</div>
      </div>
    );
  }

  const userPosts = posts.filter((p) => p.authorId === profileUser.id && (isSelf || p.isPublic));
  const userBoards = boards.filter((b) => b.ownerId === profileUser.id);
  const activeBoard = userBoards.find((b) => b.id === selectedBoardId) || null;
  const activeBoardPosts = activeBoard ? posts.filter((p) => activeBoard.postIds.includes(p.id)) : [];
  const userCommunities = communities.filter((c) => (c.memberIds || []).includes(profileUser.id));

  const isFollowing = (currentUser?.following || []).includes(profileUser.id);
  const followerUsers = users.filter((u) => (u.following || []).includes(profileUser.id));

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateMyAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadAvatar = () => {
    if (profileUser.avatarUrl) {
      const link = document.createElement('a');
      link.href = profileUser.avatarUrl;
      link.download = `${profileUser.id}-avatar.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(`已下載 ${profileUser.id} 的頭像`);
      return;
    }
    // Generate crisp SVG avatar download when using initials avatar
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" rx="200" fill="${profileUser.avatarColor || '#3B3B44'}"/><text x="200" y="220" text-anchor="middle" fill="#F5F5F7" font-family="sans-serif" font-weight="700" font-size="120">${profileUser.avatarInitials || profileUser.id.slice(0, 2)}</text></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profileUser.id}-avatar.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`已下載 ${profileUser.id} 的頭像`);
  };

  const handleDownloadIdCard = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profileUser.id).catch(() => {});
    }
    showToast(`已複製創作者 ID：${profileUser.id}`);
  };

  const content = (
    <div className={isSelf ? 'page-content' : ''} style={!isSelf ? { flex: 1, overflowY: 'auto', paddingBottom: 32 } : undefined}>
      <header className="top-bar" style={!isSelf ? { borderBottom: '1px solid var(--border-subtle)' } : undefined}>
        {isSelf ? (
          <span className="brand-title">個人資料</span>
        ) : (
          <button
            type="button"
            onClick={goBack}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}
          >
            <ArrowLeft size={18} />
            <span>退出</span>
          </button>
        )}

        {isSelf ? (
          <button
            type="button"
            className="icon-btn"
            aria-label="帳號設定"
            onClick={() => setShowSettings((prev) => !prev)}
          >
            <Settings size={20} />
          </button>
        ) : (
          <span style={{ fontSize: 14, fontWeight: 700 }}>{profileUser.id}</span>
        )}
      </header>

      {isSelf && showSettings && (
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

      {/* Profile Header */}
      <div style={{ padding: '12px 16px 16px', display: 'flex', gap: 16, alignItems: 'center' }}>
        <AvatarCircle user={profileUser} size={78} onClick={() => setShowAvatarModal(true)} />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={() => (isSelf ? setShowAvatarModal(true) : handleDownloadIdCard())}
              style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', textAlign: 'left' }}
            >
              {profileUser.id}
            </button>
            {isSelf ? (
              <button
                type="button"
                aria-label="修改 ID"
                onClick={() => {
                  setDraftId(profileUser.id);
                  setShowEditIdInput((v) => !v);
                }}
                style={{ color: 'var(--text-secondary)' }}
              >
                <Pencil size={14} />
              </button>
            ) : (
              <button
                type="button"
                aria-label="複製 ID"
                onClick={handleDownloadIdCard}
                style={{ color: 'var(--text-secondary)' }}
              >
                <Download size={14} />
              </button>
            )}
          </div>

          {isSelf ? (
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  setDraftId(profileUser.id);
                  setShowEditIdInput((v) => !v);
                }}
                style={{
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: 12,
                  color: 'var(--text-primary)'
                }}
              >
                修改 ID
              </button>
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                style={{
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: 12,
                  color: 'var(--text-secondary)'
                }}
              >
                更換頭像
              </button>
              <input ref={avatarInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarUpload} />
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button
                type="button"
                onClick={() => toggleFollowUser(profileUser.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-pill)',
                  background: isFollowing ? 'var(--bg-card)' : 'var(--accent-red)',
                  border: isFollowing ? '1px solid var(--border-strong)' : 'none',
                  color: isFollowing ? 'var(--text-primary)' : '#FFFFFF',
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                {isFollowing ? <UserCheck size={14} /> : <UserPlus size={14} />}
                <span>{isFollowing ? '追蹤中' : '追蹤'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowInviteModal(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                <Users size={13} />
                <span>邀請入群</span>
              </button>
            </div>
          )}

          {/* Stats Row */}
          <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
            <button
              type="button"
              onClick={() => setShowFollowersModal(true)}
              style={{ textAlign: 'left' }}
            >
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>追蹤</div>
              <div style={{ fontSize: 15, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 2 }}>
                {profileUser.followersCount ?? 0}
              </div>
            </button>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>瀏覽</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{profileUser.viewsCount ?? '0'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>按讚</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{profileUser.likesCount ?? 0}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline ID Edit Form (triggers 是/否 confirmation modal) */}
      {isSelf && showEditIdInput && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draftId.trim()) return;
            setConfirmIdChange(draftId.trim());
          }}
          style={{ margin: '0 16px 14px', display: 'flex', gap: 8 }}
        >
          <input
            className="text-input"
            placeholder="輸入新的使用者 ID..."
            value={draftId}
            onChange={(e) => setDraftId(e.target.value)}
            autoFocus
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
            套用
          </button>
        </form>
      )}

      {/* Sub-navigation Tabs */}
      <div style={{ display: 'flex', gap: 22, padding: '0 16px', borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={() => { setActiveSubTab('works'); setSelectedBoardId(null); }}
          style={{
            fontSize: 15,
            fontWeight: activeSubTab === 'works' ? 700 : 500,
            color: activeSubTab === 'works' ? 'var(--text-primary)' : 'var(--text-secondary)',
            paddingBottom: 10,
            borderBottom: activeSubTab === 'works' ? '2.5px solid var(--accent-red)' : '2.5px solid transparent'
          }}
        >
          {isSelf ? '我的作品' : '他的圖'}
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('boards')}
          style={{
            fontSize: 15,
            fontWeight: activeSubTab === 'boards' ? 700 : 500,
            color: activeSubTab === 'boards' ? 'var(--text-primary)' : 'var(--text-secondary)',
            paddingBottom: 10,
            borderBottom: activeSubTab === 'boards' ? '2.5px solid var(--accent-red)' : '2.5px solid transparent'
          }}
        >
          {isSelf ? `收藏圖板 (${userBoards.length})` : `圖板 (${userBoards.length})`}
        </button>
        {!isSelf && (
          <button
            type="button"
            onClick={() => setActiveSubTab('groups')}
            style={{
              fontSize: 15,
              fontWeight: activeSubTab === 'groups' ? 700 : 500,
              color: activeSubTab === 'groups' ? 'var(--text-primary)' : 'var(--text-secondary)',
              paddingBottom: 10,
              borderBottom: activeSubTab === 'groups' ? '2.5px solid var(--accent-red)' : '2.5px solid transparent'
            }}
          >
            目前的群組 ({userCommunities.length})
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="section-block" style={{ paddingTop: 14 }}>
        {activeSubTab === 'works' && <MasonryGrid posts={userPosts} />}

        {activeSubTab === 'boards' && (
          activeBoard ? (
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
              {isSelf && (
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
              )}

              {userBoards.length === 0 ? (
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>尚無圖板</p>
              ) : (
                userBoards.map((b) => (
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
                ))
              )}
            </div>
          )
        )}

        {activeSubTab === 'groups' && !isSelf && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {userCommunities.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>尚未加入任何社群</p>
            ) : (
              userCommunities.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => pushView({ type: 'communityDetail', communityId: c.id })}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    textAlign: 'left'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.membersCount} 位成員</div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--accent-red)', fontWeight: 600 }}>查看</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* 修改 ID「是／否」確認彈窗 */}
      {confirmIdChange && (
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
          onClick={() => setConfirmIdChange(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="確認修改 ID"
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
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>確定要修改個人 ID 嗎？</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
              你的個人 ID 將變更為 <strong>{confirmIdChange}</strong>，是否確認套用？
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmIdChange(null)}
              >
                否
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ marginTop: 0 }}
                onClick={() => {
                  const res = updateMyId(confirmIdChange);
                  setConfirmIdChange(null);
                  if (res.ok) setShowEditIdInput(false);
                }}
              >
                是
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 頭像大圖檢視 & 下載 / 修改彈窗 */}
      {showAvatarModal && (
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
          onClick={() => setShowAvatarModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="檢視大頭貼"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 340,
              background: 'var(--bg-surface)',
              borderRadius: 20,
              border: '1px solid var(--border-strong)',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14
            }}
          >
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Maximize2 size={15} /> {profileUser.id}
              </span>
              <button type="button" onClick={() => setShowAvatarModal(false)} aria-label="關閉">
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: 9999,
                background: profileUser.avatarColor || '#3B3B44',
                border: '2px solid var(--border-strong)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 64,
                fontWeight: 700,
                color: '#F5F5F7'
              }}
            >
              {profileUser.avatarUrl ? (
                <img src={profileUser.avatarUrl} alt={profileUser.id} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                profileUser.avatarInitials || profileUser.id.slice(0, 2).toUpperCase()
              )}
            </div>

            <div style={{ width: '100%', display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleDownloadAvatar}
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              >
                <Download size={15} /> 下載頭像
              </button>
              {isSelf && (
                <button
                  type="button"
                  className="btn-primary"
                  style={{ marginTop: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                  onClick={() => avatarInputRef.current?.click()}
                >
                  <Upload size={15} /> 更換頭像
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 追蹤名單彈窗 */}
      {showFollowersModal && (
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
          onClick={() => setShowFollowersModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="追蹤名單"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 430,
              background: 'var(--bg-surface)',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              border: '1px solid var(--border-strong)',
              padding: '16px 16px 28px',
              maxHeight: '60dvh',
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>{profileUser.id} 的追蹤者</h3>
              <button type="button" onClick={() => setShowFollowersModal(false)} aria-label="關閉">
                <X size={18} />
              </button>
            </div>
            {followerUsers.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>目前尚無追蹤者資料</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {followerUsers.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setShowFollowersModal(false);
                      if (u.id !== currentUser?.id) {
                        pushView({ type: 'userProfile', userId: u.id });
                      }
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      textAlign: 'left'
                    }}
                  >
                    <span className="pin-avatar" style={{ background: u.avatarColor }}>
                      {u.avatarInitials}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{u.id}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 邀請入群彈窗 */}
      {showInviteModal && !isSelf && (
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
          onClick={() => setShowInviteModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="邀請入群"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 430,
              background: 'var(--bg-surface)',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              border: '1px solid var(--border-strong)',
              padding: '16px 16px 28px',
              maxHeight: '60dvh',
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>邀請 {profileUser.id} 加入社群</h3>
              <button type="button" onClick={() => setShowInviteModal(false)} aria-label="關閉">
                <X size={18} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {communities.map((c) => {
                const alreadyIn = (c.memberIds || []).includes(profileUser.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    disabled={alreadyIn}
                    onClick={() => {
                      inviteUserToCommunity(profileUser.id, c.id);
                      setShowInviteModal(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      opacity: alreadyIn ? 0.55 : 1,
                      textAlign: 'left'
                    }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: alreadyIn ? 'var(--text-muted)' : 'var(--accent-red)', fontWeight: 600 }}>
                      {alreadyIn ? '已在群內' : '邀請加入'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (!isSelf) {
    return (
      <div className="modal-page" role="dialog" aria-modal="true" aria-label={`${profileUser.id} 的個人資料`}>
        {content}
      </div>
    );
  }

  return content;
}
