import React, { useRef, useState } from 'react';
import PinCard from './PinCard';
import HorizontalProgressBar from './HorizontalProgressBar';

export default function HorizontalMasonrySection({ title, showDot = false, posts }) {
  const scrollRef = useRef(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const columns = [];
  for (let i = 0; i < posts.length; i += 2) {
    columns.push(posts.slice(i, i + 2));
  }

  return (
    <section className="section-block" style={{ paddingTop: 14, paddingBottom: 14 }}>
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {showDot && <span className="section-dot" aria-hidden="true" />}
      </div>

      {posts.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: 13, padding: '12px 0' }}>
          目前尚無作品
        </p>
      ) : (
        <>
          <div
            ref={scrollRef}
            className="no-scrollbar"
            style={{
              display: 'flex',
              gap: 10,
              overflowX: 'auto',
              scrollSnapType: isDragging ? 'none' : 'x proximity',
              paddingBottom: 4
            }}
          >
            {columns.map((col, idx) => (
              <div
                key={idx}
                style={{
                  flex: '0 0 180px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  scrollSnapAlign: isDragging ? 'none' : 'start'
                }}
              >
                {col.map((post) => (
                  <PinCard
                    key={post.id}
                    post={post}
                    isMenuOpen={openMenuId === post.id}
                    onToggleMenu={() => setOpenMenuId((prev) => (prev === post.id ? null : post.id))}
                    onCloseMenu={() => setOpenMenuId(null)}
                  />
                ))}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 12 }}>
            <HorizontalProgressBar
              scrollRef={scrollRef}
              label={title}
              stepPx={140}
              itemCount={posts.length}
              onDragChange={setIsDragging}
            />
          </div>
        </>
      )}
    </section>
  );
}
