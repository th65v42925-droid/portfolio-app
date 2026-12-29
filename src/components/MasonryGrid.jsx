import React, { useState } from 'react';
import PinCard from './PinCard';

export default function MasonryGrid({ posts }) {
  const [openMenuId, setOpenMenuId] = useState(null);

  const leftCol = [];
  const rightCol = [];
  posts.forEach((post, index) => {
    if (index % 2 === 0) leftCol.push(post);
    else rightCol.push(post);
  });

  if (posts.length === 0) {
    return (
      <p style={{ color: 'var(--text-muted)', fontSize: 13, padding: '12px 0' }}>
        目前尚無符合條件的作品
      </p>
    );
  }

  return (
    <div className="masonry-grid">
      <div className="masonry-col">
        {leftCol.map((post) => (
          <PinCard
            key={post.id}
            post={post}
            isMenuOpen={openMenuId === post.id}
            onToggleMenu={() => setOpenMenuId((prev) => (prev === post.id ? null : post.id))}
            onCloseMenu={() => setOpenMenuId(null)}
          />
        ))}
      </div>
      <div className="masonry-col">
        {rightCol.map((post) => (
          <PinCard
            key={post.id}
            post={post}
            isMenuOpen={openMenuId === post.id}
            onToggleMenu={() => setOpenMenuId((prev) => (prev === post.id ? null : post.id))}
            onCloseMenu={() => setOpenMenuId(null)}
          />
        ))}
      </div>
    </div>
  );
}
