import React, { useState } from 'react';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  UserPlus,
  MessageSquare,
  Users,
  CheckCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const TYPE_META = {
  like: { label: '按讚', Icon: Heart, color: '#EF4444' },
  comment: { label: '留言', Icon: MessageCircle, color: '#38BDF8' },
  follow: { label: '新增追蹤', Icon: UserPlus, color: '#22C55E' },
  community_msg: { label: '社群新訊息', Icon: MessageSquare, color: '#F59E0B' },
  community_invite: { label: '入群邀請', Icon: Users, color: '#A855F7' }
};

export default function NotificationsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    goBack,
    pushView,
    switchTab,
    showToast
  } = useApp();
  const [filter, setFilter] = useState('all'); // 'all' | 'social' | 'community'

  const filtered = notifications.filter((n) => {
    if (filter === 'social') return n.type === 'like' || n.type === 'comment' || n.type === 'follow';
    if (filter === 'community') return n.type === 'community_msg' || n.type === 'community_invite';
    return true;
  });

  const handleNotificationClick = (n) => {
    markNotificationRead(n.id);
    if (n.targetPostId) {
      pushView({ type: 'postDetail', postId: n.targetPostId });
      return;
    }
    if (n.type === 'community_msg' || n.type === 'community_invite') {
      if (n.targetCommunityId) {
        pushView({ type: 'communityDetail', communityId: n.targetCommunityId });
      } else {
        goBack();
        switchTab('community');
      }
      return;
    }
    if (n.type === 'follow') {
      pushView({ type: 'userProfile', userId: n.targetUserId || n.actorId });
    }
  };

  return (
    <div className="modal-page" role="dialog" aria-modal="true" aria-label="通知中心">
      <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={goBack}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}
        >
          <ArrowLeft size={18} />
          <span>退出</span>
        </button>

        <span style={{ fontSize: 15, fontWeight: 700 }}>通知</span>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--text-secondary)'
          }}
        >
          <CheckCheck size={15} />
          <span>全部已讀</span>
        </button>
      </header>

      <div style={{ display: 'flex', gap: 8, padding: '12px 16px 6px' }}>
        {[
          { id: 'all', label: '全部' },
          { id: 'social', label: '按讚・留言・追蹤' },
          { id: 'community', label: '社群訊息・邀請' }
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`tag-chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-muted)', paddingTop: 12 }}>目前沒有通知</p>
        ) : (
          filtered.map((n) => {
            const meta = TYPE_META[n.type] || TYPE_META.like;
            const Icon = meta.Icon;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => handleNotificationClick(n)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: n.read ? 'var(--bg-card)' : 'var(--bg-card-hover)',
                  border: `1px solid ${n.read ? 'var(--border-subtle)' : 'var(--border-strong)'}`,
                  textAlign: 'left',
                  position: 'relative'
                }}
              >
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 9999,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: meta.color,
                    flexShrink: 0
                  }}
                >
                  <Icon size={17} />
                </span>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: meta.color }}>{meta.label}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.createdAt}</span>
                  </div>
                  <p style={{ fontSize: 13, marginTop: 3, color: 'var(--text-primary)' }}>
                    <strong>{n.actorId}</strong> {n.text}
                  </p>
                </div>

                {!n.read && (
                  <span
                    aria-label="未讀"
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 9999,
                      background: 'var(--accent-red)',
                      marginTop: 6,
                      flexShrink: 0
                    }}
                  />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
