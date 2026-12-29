import React, { useRef, useState } from 'react';
import { Plus, Bell, Sun, Moon } from 'lucide-react';
import { TOP_TAGS } from '../data/seedData';
import { useApp } from '../context/AppContext';
import HorizontalMasonrySection from './HorizontalMasonrySection';
import HorizontalProgressBar from './HorizontalProgressBar';

export default function HomePage() {
  const { currentUser, posts, unreadNotificationsCount, theme, toggleTheme, switchTab, pushView } = useApp();
  const [selectedTag, setSelectedTag] = useState('#標籤');
  const tagStripRef = useRef(null);

  const publicPosts = posts.filter((p) => p.isPublic);
  const followingIds = currentUser?.following || [];

  const followingPosts = publicPosts.filter((p) => followingIds.includes(p.authorId));
  const recommendedPosts = publicPosts.filter(
    (p) => !followingIds.includes(p.authorId) && p.authorId !== currentUser?.id
  );

  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    if (tag !== '#標籤') {
      switchTab('search', { searchTag: tag });
    }
  };

  return (
    <div className="page-content">
      <header className="top-bar">
        <div className="brand-group">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect x="3" y="5" width="22" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="9.5" cy="11.5" r="2" fill="#EF4444" />
            <path d="M5 20L11.5 14.5L16 18.5L19.5 15L23 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="brand-title">Portfolio</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label={theme === 'dark' ? '切換至淺色模式' : '切換至深色模式'}
            title={theme === 'dark' ? '切換至淺色模式' : '切換至深色模式'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="發布作品"
            onClick={() => pushView({ type: 'upload' })}
          >
            <Plus size={22} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="通知中心"
            onClick={() => pushView({ type: 'notifications' })}
          >
            <Bell size={20} />
            {unreadNotificationsCount > 0 && (
              <span className="unread-dot" aria-label="未讀通知" />
            )}
          </button>
        </div>
      </header>

      <div
        ref={tagStripRef}
        className="tag-strip no-scrollbar"
        role="tablist"
        aria-label="熱門標籤"
        style={{ paddingBottom: 14 }}
      >
        {TOP_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            role="tab"
            aria-selected={selectedTag === tag}
            className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
            onClick={() => handleTagClick(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div style={{ padding: '4px 16px 14px' }}>
        <HorizontalProgressBar
          scrollRef={tagStripRef}
          label="熱門標籤"
          stepPx={120}
          itemCount={TOP_TAGS.length}
        />
      </div>

      <HorizontalMasonrySection title="你的追蹤" showDot posts={followingPosts} />

      <div style={{ height: 1, background: 'var(--border-subtle)', margin: '6px 16px' }} aria-hidden="true" />

      <HorizontalMasonrySection title="為你推薦" posts={recommendedPosts} />
    </div>
  );
}
