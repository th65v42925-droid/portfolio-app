import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BOARDS,
  INITIAL_COMMUNITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_SEARCH_HISTORY,
  INITIAL_USERS
} from '../data/seedData';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  USERS: 'portfolio_v1_users',
  POSTS: 'portfolio_v2_posts',
  BOARDS: 'portfolio_v1_boards',
  COMMUNITIES: 'portfolio_v1_communities',
  SEARCH_HISTORY: 'portfolio_v1_search_history',
  NOTIFICATIONS: 'portfolio_v1_notifications',
  SESSION: 'portfolio_v1_session',
  THEME: 'portfolio_v1_theme'
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => loadJson(STORAGE_KEYS.USERS, INITIAL_USERS));
  const [posts, setPosts] = useState(() => {
    const saved = loadJson(STORAGE_KEYS.POSTS, INITIAL_POSTS);
    const savedIds = new Set(saved.map((p) => p.id));
    const missingSeed = INITIAL_POSTS.filter((p) => !savedIds.has(p.id));
    return missingSeed.length > 0 ? [...saved, ...missingSeed] : saved;
  });
  const [boards, setBoards] = useState(() => loadJson(STORAGE_KEYS.BOARDS, INITIAL_BOARDS));
  const [communities, setCommunities] = useState(() =>
    loadJson(STORAGE_KEYS.COMMUNITIES, INITIAL_COMMUNITIES)
  );
  const [searchHistory, setSearchHistory] = useState(() =>
    loadJson(STORAGE_KEYS.SEARCH_HISTORY, INITIAL_SEARCH_HISTORY)
  );
  const [notifications, setNotifications] = useState(() =>
    loadJson(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  );
  const [currentUserId, setCurrentUserId] = useState(() => loadJson(STORAGE_KEYS.SESSION, null));
  const [theme, setTheme] = useState(() => loadJson(STORAGE_KEYS.THEME, 'dark'));

  // Navigation stack: bottom entry is always a tab view; subpages/modals push on top
  const [navStack, setNavStack] = useState([{ type: 'tab', tab: 'home', params: {} }]);
  const [toast, setToast] = useState(null);

  // Global quick modals (overlay above current page)
  const [boardPickerPostId, setBoardPickerPostId] = useState(null);
  const [sharePostId, setSharePostId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOARDS, JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMMUNITIES, JSON.stringify(communities));
  }, [communities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(currentUserId));
  }, [currentUserId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const currentUser = users.find((u) => u.id === currentUserId) || null;
  const currentView = navStack[navStack.length - 1];
  const activeTab = [...navStack].reverse().find((v) => v.type === 'tab')?.tab || 'home';

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__portfolioToastTimer);
    window.__portfolioToastTimer = window.setTimeout(() => setToast(null), 2400);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(next === 'dark' ? '已切換至深色模式' : '已切換至淺色模式');
      return next;
    });
  };

  const login = (identifier, password) => {
    const trimmed = identifier.trim();
    if (!trimmed || !password) {
      return { ok: false, error: '請輸入帳號／Email 與密碼' };
    }
    const found = users.find(
      (u) => (u.id.toLowerCase() === trimmed.toLowerCase() || u.email.toLowerCase() === trimmed.toLowerCase()) && u.password === password
    );
    if (!found) {
      return { ok: false, error: '帳號／Email 或密碼錯誤' };
    }
    setCurrentUserId(found.id);
    setNavStack([{ type: 'tab', tab: 'home', params: {} }]);
    return { ok: true };
  };

  const register = ({ id, email, password }) => {
    const cleanId = id.trim();
    const cleanEmail = email.trim();
    if (!cleanId || !cleanEmail || !password) {
      return { ok: false, error: '請填寫使用者名稱/ID、Email 與密碼' };
    }
    if (password.length < 4) {
      return { ok: false, error: '密碼長度至少需 4 個字元' };
    }
    if (users.some((u) => u.id.toLowerCase() === cleanId.toLowerCase())) {
      return { ok: false, error: '此使用者 ID 已被使用' };
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail.toLowerCase())) {
      return { ok: false, error: '此 Email 已被註冊' };
    }
    const newUser = {
      id: cleanId,
      email: cleanEmail,
      password,
      avatarInitials: cleanId.slice(0, 2).toUpperCase(),
      avatarColor: '#3B3B44',
      following: ['Andy_Art', 'Zoe_Sketch'],
      followersCount: 0,
      viewsCount: '0',
      likesCount: 0
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    setNavStack([{ type: 'tab', tab: 'home', params: {} }]);
    showToast(`歡迎加入 Portfolio，${newUser.id}！`);
    return { ok: true };
  };

  const logout = () => {
    setCurrentUserId(null);
    setNavStack([{ type: 'tab', tab: 'home', params: {} }]);
    showToast('已登出帳號');
  };

  const switchTab = (tab, params = {}) => {
    setNavStack((prev) => {
      const top = prev[prev.length - 1];
      if (top && top.type === 'tab' && top.tab === tab && JSON.stringify(top.params) === JSON.stringify(params)) {
        return prev;
      }
      return [...prev, { type: 'tab', tab, params }];
    });
  };

  const pushView = (view) => {
    setNavStack((prev) => [...prev, view]);
  };

  const goBack = () => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  // Phase 2: Boards & Post Actions
  const createBoard = (name) => {
    const clean = name.trim();
    if (!clean || !currentUser) return null;
    const existing = boards.find(
      (b) => b.ownerId === currentUser.id && b.name.toLowerCase() === clean.toLowerCase()
    );
    if (existing) {
      showToast(`圖板「${existing.name}」已存在`);
      return existing;
    }
    const newBoard = {
      id: `board-${Date.now()}`,
      ownerId: currentUser.id,
      name: clean,
      postIds: []
    };
    setBoards((prev) => [newBoard, ...prev]);
    showToast(`已建立圖板「${clean}」`);
    return newBoard;
  };

  const togglePostInBoard = (boardId, postId) => {
    setBoards((prev) =>
      prev.map((b) => {
        if (b.id !== boardId) return b;
        const exists = b.postIds.includes(postId);
        const nextPostIds = exists ? b.postIds.filter((id) => id !== postId) : [postId, ...b.postIds];
        showToast(exists ? `已從「${b.name}」移除` : `已放入圖板「${b.name}」`);
        return { ...b, postIds: nextPostIds };
      })
    );
  };

  const addPost = ({ title, description, tags, imageUrl, aspectRatio, isPublic, boardId }) => {
    if (!currentUser) return;
    const newPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      title: title.trim() || '未命名作品',
      description: description.trim(),
      tags: tags.length > 0 ? tags : ['#設計'],
      imageUrl: imageUrl || '/art/art-01.svg',
      aspectRatio: aspectRatio || '3 / 4',
      isPublic,
      likes: 0,
      likedBy: [],
      comments: [],
      createdAt: Date.now()
    };
    setPosts((prev) => [newPost, ...prev]);
    if (boardId) {
      setBoards((prev) =>
        prev.map((b) => (b.id === boardId ? { ...b, postIds: [newPost.id, ...b.postIds] } : b))
      );
    }
    showToast(isPublic ? '作品已公開發布！' : '作品已儲存為私人作品');
    return newPost;
  };

  const toggleLikePost = (postId) => {
    if (!currentUser) return;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const likedBy = p.likedBy || [];
        const hasLiked = likedBy.includes(currentUser.id);
        return {
          ...p,
          likes: hasLiked ? Math.max(0, p.likes - 1) : p.likes + 1,
          likedBy: hasLiked ? likedBy.filter((id) => id !== currentUser.id) : [...likedBy, currentUser.id]
        };
      })
    );
  };

  const addComment = (postId, text) => {
    const clean = text.trim();
    if (!clean || !currentUser) return;
    const comment = {
      id: `c-${Date.now()}`,
      authorId: currentUser.id,
      text: clean,
      createdAt: '剛剛'
    };
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, comments: [...(p.comments || []), comment] } : p))
    );
    showToast('已送出留言');
  };

  const downloadPostImage = (post) => {
    const link = document.createElement('a');
    link.href = post.imageUrl;
    link.download = `${post.id}.${post.imageUrl.startsWith('data:image/') ? 'png' : 'svg'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('已下載作品圖片');
  };

  // Phase 3: Search History & Notifications
  const addSearchHistory = (term) => {
    const clean = term.trim();
    if (!clean) return;
    setSearchHistory((prev) => [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 12));
  };

  const removeSearchHistory = (term) => {
    setSearchHistory((prev) => prev.filter((item) => item !== term));
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = (notifId) => {
    setNotifications((prev) => prev.map((n) => (n.id === notifId ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('已將全部通知標記為已讀');
  };

  // Phase 4: Communities CRUD, Pin, Join, Delete (Owner-only), Chat & Image Share
  const createCommunity = ({ name, description }) => {
    const cleanName = name.trim();
    if (!cleanName || !currentUser) return null;
    const newComm = {
      id: `comm-${Date.now()}`,
      name: cleanName,
      description: description?.trim() || '設計創作者交流社群',
      ownerId: currentUser.id,
      memberIds: [currentUser.id],
      membersCount: 1,
      pinnedBy: [],
      unread: false,
      lastActivity: '剛剛建立',
      messages: []
    };
    setCommunities((prev) => [newComm, ...prev]);
    showToast(`已建立社群「${cleanName}」`);
    return newComm;
  };

  const deleteCommunity = (communityId) => {
    if (!currentUser) return false;
    const target = communities.find((c) => c.id === communityId);
    if (!target || target.ownerId !== currentUser.id) {
      showToast('僅限社群建立者（群主）可刪除社群');
      return false;
    }
    setCommunities((prev) => prev.filter((c) => c.id !== communityId));
    showToast(`已刪除社群「${target.name}」`);
    return true;
  };

  const joinCommunity = (communityId) => {
    if (!currentUser) return;
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== communityId) return c;
        if (c.memberIds.includes(currentUser.id)) return c;
        return {
          ...c,
          memberIds: [...c.memberIds, currentUser.id],
          membersCount: c.membersCount + 1
        };
      })
    );
    showToast('已加入社群');
  };

  const togglePinCommunity = (communityId) => {
    if (!currentUser) return;
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== communityId) return c;
        const isPinned = (c.pinnedBy || []).includes(currentUser.id);
        showToast(isPinned ? `已取消釘選「${c.name}」` : `已釘選「${c.name}」`);
        return {
          ...c,
          pinnedBy: isPinned
            ? c.pinnedBy.filter((id) => id !== currentUser.id)
            : [...(c.pinnedBy || []), currentUser.id]
        };
      })
    );
  };

  const markCommunityRead = (communityId) => {
    setCommunities((prev) =>
      prev.map((c) => (c.id === communityId && c.unread ? { ...c, unread: false } : c))
    );
  };

  const sendCommunityMessage = (communityId, { text, imageUrl, postId }) => {
    if (!currentUser) return;
    const cleanText = (text || '').trim();
    if (!cleanText && !imageUrl) return;
    const msg = {
      id: `m-${Date.now()}`,
      authorId: currentUser.id,
      text: cleanText,
      imageUrl: imageUrl || null,
      postId: postId || null,
      createdAt: '剛剛'
    };
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== communityId) return c;
        return {
          ...c,
          unread: false,
          lastActivity: imageUrl ? '剛才：分享了一張圖片' : `剛才：${cleanText.slice(0, 14)}`,
          messages: [...(c.messages || []), msg]
        };
      })
    );
  };

  // Phase 5: Profile (Self & Others), Follow Toggle, Invite to Community
  const updateMyId = (newId) => {
    const clean = newId.trim();
    if (!clean || !currentUser) return { ok: false, error: 'ID 不可為空白' };
    if (clean === currentUser.id) return { ok: true };
    if (users.some((u) => u.id.toLowerCase() === clean.toLowerCase() && u.id !== currentUser.id)) {
      showToast('此 ID 已被其他使用者使用');
      return { ok: false, error: '此 ID 已被使用' };
    }
    const oldId = currentUser.id;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === oldId) {
          return { ...u, id: clean, avatarInitials: clean.slice(0, 2).toUpperCase() };
        }
        return {
          ...u,
          following: (u.following || []).map((fid) => (fid === oldId ? clean : fid))
        };
      })
    );
    setPosts((prev) =>
      prev.map((p) => ({
        ...p,
        authorId: p.authorId === oldId ? clean : p.authorId,
        likedBy: (p.likedBy || []).map((id) => (id === oldId ? clean : id)),
        comments: (p.comments || []).map((c) => ({
          ...c,
          authorId: c.authorId === oldId ? clean : c.authorId
        }))
      }))
    );
    setBoards((prev) =>
      prev.map((b) => ({
        ...b,
        ownerId: b.ownerId === oldId ? clean : b.ownerId
      }))
    );
    setCommunities((prev) =>
      prev.map((c) => ({
        ...c,
        ownerId: c.ownerId === oldId ? clean : c.ownerId,
        memberIds: (c.memberIds || []).map((id) => (id === oldId ? clean : id)),
        pinnedBy: (c.pinnedBy || []).map((id) => (id === oldId ? clean : id)),
        messages: (c.messages || []).map((m) => ({
          ...m,
          authorId: m.authorId === oldId ? clean : m.authorId
        }))
      }))
    );
    setCurrentUserId(clean);
    showToast(`已更新個人 ID 為「${clean}」`);
    return { ok: true };
  };

  const updateMyAvatar = (avatarUrl) => {
    if (!currentUser || !avatarUrl) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, avatarUrl } : u))
    );
    showToast('已更新個人頭像');
  };

  const toggleFollowUser = (targetUserId) => {
    if (!currentUser || targetUserId === currentUser.id) return;
    const isCurrentlyFollowing = (currentUser.following || []).includes(targetUserId);
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            following: isCurrentlyFollowing
              ? (u.following || []).filter((id) => id !== targetUserId)
              : [...(u.following || []), targetUserId]
          };
        }
        if (u.id === targetUserId) {
          return {
            ...u,
            followersCount: isCurrentlyFollowing
              ? Math.max(0, (u.followersCount || 0) - 1)
              : (u.followersCount || 0) + 1
          };
        }
        return u;
      })
    );
    showToast(isCurrentlyFollowing ? `已取消追蹤 ${targetUserId}` : `已追蹤 ${targetUserId}`);
  };

  const inviteUserToCommunity = (targetUserId, communityId) => {
    if (!currentUser) return;
    const comm = communities.find((c) => c.id === communityId);
    if (!comm) return;
    if ((comm.memberIds || []).includes(targetUserId)) {
      showToast(`${targetUserId} 已經在「${comm.name}」中了`);
      return;
    }
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === communityId
          ? {
              ...c,
              memberIds: [...(c.memberIds || []), targetUserId],
              membersCount: c.membersCount + 1
            }
          : c
      )
    );
    showToast(`已邀請 ${targetUserId} 加入「${comm.name}」`);
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        posts,
        boards,
        communities,
        updateMyId,
        updateMyAvatar,
        toggleFollowUser,
        inviteUserToCommunity,
        createCommunity,
        deleteCommunity,
        joinCommunity,
        togglePinCommunity,
        markCommunityRead,
        sendCommunityMessage,
        searchHistory,
        addSearchHistory,
        removeSearchHistory,
        notifications,
        unreadNotificationsCount,
        markNotificationRead,
        markAllNotificationsRead,
        theme,
        toggleTheme,
        navStack,
        currentView,
        activeTab,
        toast,
        showToast,
        login,
        register,
        logout,
        switchTab,
        pushView,
        goBack,
        createBoard,
        togglePostInBoard,
        addPost,
        toggleLikePost,
        addComment,
        downloadPostImage,
        boardPickerPostId,
        setBoardPickerPostId,
        sharePostId,
        setSharePostId
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
