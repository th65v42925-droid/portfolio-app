import React, { useMemo, useState } from 'react';
import { Search, Camera, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MasonryGrid from './MasonryGrid';

export default function SearchPage({ initialTag }) {
  const { posts, searchHistory, addSearchHistory, removeSearchHistory } = useApp();
  const [query, setQuery] = useState(initialTag || '');
  const [submittedQuery, setSubmittedQuery] = useState(initialTag || '');

  const publicPosts = useMemo(() => posts.filter((p) => p.isPublic), [posts]);

  // Build tag -> representative thumbnail map
  const tagCatalog = useMemo(() => {
    const map = new Map();
    publicPosts.forEach((p) => {
      (p.tags || []).forEach((t) => {
        if (!map.has(t)) map.set(t, p.imageUrl);
      });
    });
    searchHistory.forEach((t) => {
      if (t.startsWith('#') && !map.has(t)) {
        map.set(t, '/wallpaper/wp-01.jpg');
      }
    });
    return Array.from(map.entries()).map(([tag, thumb]) => ({ tag, thumb }));
  }, [publicPosts, searchHistory]);

  const getThumbForTerm = (term) => {
    const lower = term.toLowerCase();
    const match = publicPosts.find(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(lower))
    );
    return match?.imageUrl || null;
  };

  // Live #tag suggestions while typing
  const liveSuggestions = useMemo(() => {
    const clean = query.trim().toLowerCase().replace(/^#/, '');
    if (!clean) return [];
    return tagCatalog.filter(({ tag }) => tag.toLowerCase().includes(clean));
  }, [query, tagCatalog]);

  // Masonry search results when submitted
  const searchResults = useMemo(() => {
    const clean = submittedQuery.trim().toLowerCase();
    if (!clean) return [];
    const bare = clean.replace(/^#/, '');
    return publicPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(clean) ||
        p.description?.toLowerCase().includes(clean) ||
        p.authorId.toLowerCase().includes(clean) ||
        (p.tags || []).some(
          (t) => t.toLowerCase().includes(clean) || t.toLowerCase().includes(bare)
        )
    );
  }, [submittedQuery, publicPosts]);

  const executeSearch = (term) => {
    const clean = term.trim();
    if (!clean) return;
    setQuery(clean);
    setSubmittedQuery(clean);
    addSearchHistory(clean);
  };

  const handleClear = () => {
    setQuery('');
    setSubmittedQuery('');
  };

  const isTypingSuggestions = query.trim() !== '' && query.trim() !== submittedQuery.trim();
  const isShowingResults = submittedQuery.trim() !== '' && query.trim() === submittedQuery.trim();

  return (
    <div className="page-content" style={{ padding: '16px 16px 88px' }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeSearch(query);
        }}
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
          onChange={(e) => {
            setQuery(e.target.value);
            if (!e.target.value.trim()) setSubmittedQuery('');
          }}
        />
        {query && (
          <button
            type="button"
            aria-label="清除搜尋"
            onClick={handleClear}
            style={{ color: 'var(--text-secondary)', display: 'inline-flex' }}
          >
            <X size={16} />
          </button>
        )}
        {/* 相機圖示僅作為 UI 裝飾 */}
        <Camera size={18} color="var(--text-muted)" aria-hidden="true" />
      </form>

      {/* 狀態 1：未輸入文字 -> 顯示搜尋歷史紀錄 */}
      {!query.trim() && (
        <div>
          <div className="section-header">
            <h2 className="section-title">搜尋紀錄</h2>
            <span className="section-dot" />
          </div>
          {searchHistory.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>尚無搜尋紀錄</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {searchHistory.map((term) => {
                const thumb = getThumbForTerm(term);
                return (
                  <div
                    key={term}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => executeSearch(term)}
                      style={{
                        flex: 1,
                        textAlign: 'left',
                        fontSize: 14,
                        fontWeight: 500
                      }}
                    >
                      {term}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <button
                        type="button"
                        aria-label={`移除 ${term}`}
                        onClick={() => removeSearchHistory(term)}
                        style={{ color: 'var(--text-muted)', display: 'inline-flex' }}
                      >
                        <X size={14} />
                      </button>
                      {thumb ? (
                        <img
                          src={thumb}
                          alt=""
                          onClick={() => executeSearch(term)}
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 8,
                            objectFit: 'cover',
                            cursor: 'pointer'
                          }}
                        />
                      ) : (
                        <span style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--bg-card-hover)' }} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 狀態 2：輸入文字中 -> 即時顯示關聯 #標籤 + 小圖推薦 */}
      {isTypingSuggestions && (
        <div>
          <div className="section-header">
            <h2 className="section-title">推薦標籤</h2>
            <span className="section-dot" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {liveSuggestions.map(({ tag, thumb }) => (
              <button
                key={tag}
                type="button"
                onClick={() => executeSearch(tag)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 600 }}>{tag}</span>
                <img
                  src={thumb}
                  alt=""
                  style={{ width: 34, height: 34, borderRadius: 8, objectFit: 'cover' }}
                />
              </button>
            ))}

            <button
              type="button"
              onClick={() => executeSearch(query)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-red-soft)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: 'var(--text-primary)',
                fontSize: 14,
                fontWeight: 600
              }}
            >
              <span>搜尋「{query.trim()}」全部相關作品</span>
              <Search size={16} color="var(--accent-red)" />
            </button>
          </div>
        </div>
      )}

      {/* 狀態 3：已送出搜尋 -> 瀑布流顯示結果 */}
      {isShowingResults && (
        <div>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <h2 className="section-title">{submittedQuery}</h2>
              <span className="section-dot" />
            </div>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {searchResults.length} 件作品
            </span>
          </div>
          <MasonryGrid posts={searchResults} />
        </div>
      )}
    </div>
  );
}
