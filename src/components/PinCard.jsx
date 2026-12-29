import React, { useEffect, useRef } from 'react';
import { ChevronDown, FolderPlus, Download, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PinCard({ post, isMenuOpen, onToggleMenu, onCloseMenu }) {
  const { users, pushView, downloadPostImage, setBoardPickerPostId, setSharePostId } = useApp();
  const menuRef = useRef(null);
  const author = users.find((u) => u.id === post.authorId);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onCloseMenu();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [isMenuOpen, onCloseMenu]);

  const handleQuickAction = (e, actionLabel) => {
    e.stopPropagation();
    onCloseMenu();
    if (actionLabel === '下載圖片') {
      downloadPostImage(post);
      return;
    }
    if (actionLabel === '分享圖片') {
      setSharePostId(post.id);
      return;
    }
    if (actionLabel === '放入圖板') {
      setBoardPickerPostId(post.id);
    }
  };

  return (
    <article
      className="pin-card"
      onClick={() => pushView({ type: 'postDetail', postId: post.id })}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pushView({ type: 'postDetail', postId: post.id });
        }
      }}
    >
      <img
        src={post.imageUrl}
        alt={post.title}
        className="pin-media"
        style={{ aspectRatio: post.aspectRatio || '3 / 4' }}
        loading="lazy"
      />

      <div className="pin-overlay-footer">
        <button
          type="button"
          className="pin-author"
          onClick={(e) => {
            e.stopPropagation();
            pushView({ type: 'userProfile', userId: post.authorId });
          }}
        >
          <span
            className="pin-avatar"
            style={{ backgroundColor: author?.avatarColor || '#32323A' }}
          >
            {author?.avatarUrl ? (
              <img src={author.avatarUrl} alt="" style={{ width: '100%', height: '100%', borderRadius: 9999, objectFit: 'cover' }} />
            ) : (
              author?.avatarInitials || post.authorId.slice(0, 2).toUpperCase()
            )}
          </span>
          <span className="pin-author-name">{post.authorId}</span>
        </button>

        <button
          type="button"
          className="pin-more-btn"
          aria-label="展開快捷選單"
          aria-expanded={isMenuOpen}
          onClick={(e) => {
            e.stopPropagation();
            onToggleMenu();
          }}
        >
          <ChevronDown size={15} />
        </button>
      </div>

      {isMenuOpen && (
        <div className="quick-menu" ref={menuRef} onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="quick-menu-item"
            onClick={(e) => handleQuickAction(e, '放入圖板')}
          >
            <FolderPlus size={14} />
            <span>放入圖板</span>
          </button>
          <button
            type="button"
            className="quick-menu-item"
            onClick={(e) => handleQuickAction(e, '下載圖片')}
          >
            <Download size={14} />
            <span>下載圖片</span>
          </button>
          <button
            type="button"
            className="quick-menu-item"
            onClick={(e) => handleQuickAction(e, '分享圖片')}
          >
            <Share2 size={14} />
            <span>分享圖片</span>
          </button>
        </div>
      )}
    </article>
  );
}
