import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';

export default function HorizontalProgressBar({
  scrollRef,
  label,
  stepPx = 140,
  itemCount = 0,
  onDragChange
}) {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollState, setScrollState] = useState({ thumbWidth: 28, thumbLeft: 0, canScroll: false });

  const updateScrollMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    if (maxScroll <= 2) {
      setScrollState({ thumbWidth: 100, thumbLeft: 0, canScroll: false });
      return;
    }
    const thumbWidth = Math.max(18, Math.min(60, (clientWidth / scrollWidth) * 100));
    const ratio = scrollLeft / maxScroll;
    const thumbLeft = ratio * (100 - thumbWidth);
    setScrollState({ thumbWidth, thumbLeft, canScroll: true });
  }, [scrollRef]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollMetrics();
    const handleScroll = () => {
      if (!isDragging) updateScrollMetrics();
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateScrollMetrics);
    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollMetrics);
    };
  }, [scrollRef, itemCount, isDragging, updateScrollMetrics]);

  const scrubToClientX = (clientX) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 0 || rect.width <= 0) return;

    const fraction = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    el.scrollLeft = fraction * maxScroll;

    const thumbWidth = Math.max(18, Math.min(60, (el.clientWidth / el.scrollWidth) * 100));
    const thumbLeft = fraction * (100 - thumbWidth);
    setScrollState({ thumbWidth, thumbLeft, canScroll: true });
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    onDragChange?.(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    scrubToClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    onDragChange?.(false);
  };

  const handleStepClick = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (el.scrollLeft >= maxScroll - 4) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: stepPx, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div
        ref={trackRef}
        role="slider"
        aria-label={`${label} 橫向進度條`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollState.thumbLeft)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          flex: 1,
          height: 22,
          display: 'flex',
          alignItems: 'center',
          cursor: scrollState.canScroll ? (isDragging ? 'grabbing' : 'grab') : 'default',
          touchAction: 'none',
          userSelect: 'none'
        }}
      >
        <div
          style={{
            width: '100%',
            height: 4,
            borderRadius: 999,
            background: 'var(--track-gray)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${scrollState.thumbLeft}%`,
              width: `${scrollState.thumbWidth}%`,
              borderRadius: 999,
              background: 'var(--accent-red)',
              transition: isDragging ? 'none' : 'left 60ms linear'
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleStepClick}
        aria-label={`滑動更多「${label}」`}
        title="點擊滑動更多"
        style={{
          width: 26,
          height: 26,
          borderRadius: 9999,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          color: 'var(--text-primary)',
          flexShrink: 0
        }}
      >
        <ChevronLeft size={15} />
      </button>
    </div>
  );
}
